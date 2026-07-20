
let userUrl = `https://jsonplaceholder.typicode.com/users`;






const userContainer=  document.getElementById('userContainer');
const userForm = document.getElementById('userForm');

const namecontrol= document.getElementById('name');
const usernamecontrol= document.getElementById('username');
const emailcontrol= document.getElementById('email');
const phonecontrol= document.getElementById('phone');

const addUser = document.getElementById('addUser');
const updateUser = document.getElementById('updateUser');

const spinner= document.getElementById('spinner');


let userArr = [];

function snackbar(msg,icon){ 
      swal.fire({ 
         title:msg,
         icon:icon,
         timer:3000
      })
}



function makeApiCall(methodName,url,body=null){

 spinner.classList.remove('d-none');

    return fetch(url,{ 
          method:methodName,
          headers:{ 
             'content-type':"application/json",
              Auth:'get token from'
          }  ,
           body:body? JSON.stringify(body):null
       })
       .then((res)=>res.json());

}


    makeApiCall('GET', userUrl,null)
     .then((users)=>{
          userArr= users ;
          createCards(userArr);              

       })
     .catch((err)=>{ 
         snackbar(err,'error');      
       })
     .finally(()=>{ 
         spinner.classList.add('d-none');
       })


function createCards(arr){ 
     let res =" ";
     arr.forEach((ele,i)=>{ 
              res += `<tr id="${ele.id}">
                           <td>${arr.length-i}</td>
                           <td>${ele.name}</td>
                           <td>${ele.username}</td>
                           <td>${ele.email}</td>
                           <td>${ele.phone}</td>
                           <td><button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary"><i class="fa-solid fa-pen-to-square"></i></button></td>
                           <td><button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger"><i class="fa-solid fa-trash"></i></button></td>
                        
                    </tr>`
     }) ;
     
   userContainer.innerHTML =res;
}



function onSubmit(eve){ 
     eve.preventDefault();

     let newObj= { 
        name:namecontrol.value,
        email:emailcontrol.value,
        username:usernamecontrol.value,
        phone:phonecontrol.value,
     }

      userArr.unshift(newObj);

      makeApiCall('POST',userUrl,newObj)
       .then(()=>{ 
          createSingleUser(newObj);
          snackbar('New user added','success');
       })
       .catch((err)=>{ 
            snackbar(err,'error')       
       })
       .finally(()=>{ 
         spinner.classList.add('d-none');
       })
}



function createSingleUser(newObj){
     let tr =document.createElement('tr');
      tr.id= newObj.id;
      tr.innerHTML=     ` <td>${userArr.length}</td>
                           <td>${newObj.name}</td>
                           <td>${newObj.username}</td>
                           <td>${newObj.email}</td>
                           <td>${newObj.phone}</td>
                           <td><button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary"><i class="fa-solid fa-pen-to-square"></i></button></td>
                           <td><button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger"><i class="fa-solid fa-trash"></i></button></td>
                       `
      userContainer.prepend(tr);
   }



function onRemove(ele){ 
       let removeId= ele.closest('tr').id;
       
       let removeUrl = `${userUrl}/${removeId}`;
        
       makeApiCall('DELETE',userUrl,null)
        .then(()=>{ 
             Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                if (result.isConfirmed){ 
                      document.getElementById(removeId).remove();
                      snackbar('deleted successfully','success');
                    }  
                });
                
                
             let alltr = document.querySelectorAll('#userContainer tr' ) ;
                   alltr.forEach((ele,i)=>{
                          ele.firstElementChild.innerHTML =alltr.length-i;
                   })   

        })
        .catch((err)=>{ 
             snackbar(err,'error');
        })
        .finally(()=>{ 
             spinner.classList.add('d-none');
        })
}


function onEdit(ele){ 
     let editId= ele.closest('tr').id;
      localStorage.setItem('editId',editId);

     let editObj = userArr.find(ele=>ele.id == editId);

     namecontrol.value = editObj.name;
     emailcontrol.value = editObj.email;
     usernamecontrol.value = editObj.username;
     phonecontrol.value = editObj.phone;
    
     addUser.classList.add('d-none');
     updateUser.classList.remove('d-none');
   
     window.scrollTo({top:0,behavior:'smooth'});
}





function onUpdate(){ 
     let updateId= localStorage.getItem('editId');

     let updateUrl =`${userUrl}/${updateId}`;
     let updateObj= { 
           name:namecontrol.value ,
           email:emailcontrol.value ,
           username:usernamecontrol.value ,
           phone:phonecontrol.value ,
         }

     makeApiCall('PATCH', userUrl,updateObj)
      .then(()=>{ 
         let tr= document.getElementById(updateId);
             let updateTr= tr.children;  
                
             updateTr[1].innerHTML= updateObj.name;
             updateTr[2].innerHTML= updateObj.email;
             updateTr[3].innerHTML= updateObj.username;
             updateTr[4].innerHTML= updateObj.phone;

          addUser.classList.remove('d-none');
          updateUser.classList.add('d-none');
          tr.scrollIntoView({block:'center', behavior:'smooth'})
          userForm.reset();
          
          snackbar('update successfully' , 'success');
             
       })
      .catch((err)=>{ 
         snackbar(err,'error');
        })
      .finally(()=>{ 
         spinner.classList.add('d-none');
        })

  }



userForm.addEventListener('submit', onSubmit);
updateUser.addEventListener('click', onUpdate); 