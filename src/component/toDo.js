import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import ModeEditRoundedIcon from '@mui/icons-material/ModeEditRounded';
import { TodosContext } from '../conext/todosContext';
import { useContext } from 'react';
import { ToastContext } from '../conext/toastContext';


export default function ToDo({todo,deleteClick,editClick}){
                const{showHideToast}=useContext(ToastContext);
                // delete model
                const handleClickOpen = () => {
                    //بعت التودو هنا كباراميتر عشان استخدمة فى كومبوننت التودوليست عشان اعرف التودو الى ضغط
                    deleteClick(todo);
                };
                 // delete model
                // edit model
                const handleClickOpenEdit = () => {
                    editClick(todo);
                };

                
                // edit model
                
                const{todos,setTodos}=useContext(TodosContext);
                function handleCheckClick(){
                    const updateTodo = todos.map((to)=>{
                if (to.id==todo.id){
                    to.isCompleted=!to.isCompleted;
                }
                return to ; 
                });
            setTodos(updateTodo);
            localStorage.setItem("todos",JSON.stringify(updateTodo));
            if(todo.isCompleted)
                showHideToast("تم إكمال المهمة")
            else
                showHideToast("مهمة غير منجزة")
                };
                
    return(<>
    

        <Card className='toDoCard' sx={{ minWidth: 275,background:"#283593",color:"white",marginTop:5}}>
        <CardContent>
    <Grid container spacing={2}>
        {/* جزء الكلام */}
        <Grid size={8}>
            <Typography gutterBottom variant='h5'
            sx={{textDecoration:todo.isCompleted?"line-through":"none"}}
            >{todo.title}</Typography>
            <Typography gutterBottom variant='h6'>{todo.details}</Typography>
        </Grid>
        {/* جزء الكلام */}
        {/* جزء الايقونات */}
        <Grid size={4} display={'flex'} alignItems={"center"}justifyContent={"space-around"}>
    {/* <Stack direction="row" spacing={2} justifyContent={"space-around"} > */}
        <IconButton 
            className='iconButton' 
            aria-label="check"
            style={{  color:todo.isCompleted?"white":"#8bc34a",
                background:todo.isCompleted?"#8bc34a": "white",
                border:"solid #8bc34a 3px"}} 
            onClick={()=>{handleCheckClick();}}
        >
        <CheckCircleRoundedIcon  />
        </IconButton>
        <IconButton  className='iconButton'
            aria-label="edit"
            style={{  color:"#1769aa",background:"white",border:"solid #1769aa 3px"}}
            onClick={()=>{handleClickOpenEdit()}} >
        <ModeEditRoundedIcon />
        </IconButton>
        <IconButton className='iconButton' 
        aria-label="delete" 
        style={{  color:"#b23c17",
            background:"white",
            border:"solid #b23c17 3px"}}
            onClick={()=>{handleClickOpen()}} 
            >
                
        <DeleteIcon />
        </IconButton>
    
    {/* </Stack> */}
        </Grid>
        {/* جزء الايقونات */}
    </Grid>
       

    </CardContent>
    </Card>

    </>);
}
