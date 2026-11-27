import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
// import { useState } from 'react';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Divider, Grid } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import TextField from '@mui/material/TextField';

import ToDo from './toDo';
import { v4 as uuid } from 'uuid';

import { TodosContext } from '../conext/todosContext';
import { ToastContext } from '../conext/toastContext';
import { useContext ,useEffect , useState,useMemo} from 'react';
//dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
export default function ToDoList() {
    const{todos,setTodos}=useContext(TodosContext);
    const{showHideToast}=useContext(ToastContext);
    useEffect(()=>{
        const storageTodo = JSON.parse(localStorage.getItem("todos"));
        console.log("effect"+todos)
        setTodos(storageTodo||[]);
    }, [] );
   
    const [titleInput,setTitleInput]=useState("");
    const [displayTodosType,setDisplayTodosType]=useState("all");
    function ChangeDisplayedType(e){
        setDisplayTodosType(e.target.value);

    }

    function handleAddClick(){
            const newTodo ={
                id:uuid(),
                title:titleInput,
                details:"",
                isCompleted :false
            }
            const update=[...todos,newTodo];
            console.log("update"+todos)
            setTodos(update);
            localStorage.setItem("todos",JSON.stringify(update));
            // عشان تفضى الinputبعد مضغط أضافة
            setTitleInput("");
            showHideToast("تمت اضافة مهمة بنجاح");
            
    }
    // todo that will be show
    //filteration array
    console.log(todos)
    const compleyedTodos=useMemo(()=>{return  todos.filter( (t)=>{return t.isCompleted}); },[todos]);
    const nonCompleyedTodos=useMemo(()=>{return  todos.filter( (t)=>{return !t.isCompleted}); },[todos]);
    let todosToBeShow = todos
    if (displayTodosType=="completed")
    {
        todosToBeShow =compleyedTodos
    }
    else if(displayTodosType=="non-completed")
    {
        todosToBeShow = nonCompleyedTodos
    }
    else
    {
        todosToBeShow = todos
    }
                    // delete model
                    const [open, setOpen] = React.useState(false);
                    const [dialogTodo, setDialogTodo] = React.useState(null);
                    //التودو الى هاخدو من كوبوننت التودو عشان اعرف انا ضغط على انهى تودو
                    const handleClickOpen = (todo) => {
                        setDialogTodo(todo)
                        setOpen(true);
                    };
                    const handleClose = () => {
                        setOpen(false);
                    };
                    function handleDeleteConfirm(){
                        const updateTodo = todos.filter((to)=>{
                    // if (to.id==todo.id){
                    //     to.isCompleted=!to.isCompleted;
                    //     return false;
                    // }
                    // else return true;
                    return to.id != dialogTodo.id
                    });
                    setTodos(updateTodo)
                    localStorage.setItem("todos",JSON.stringify(updateTodo));
                    handleClose()
                    showHideToast("تم الحذف بنجاح");
                    }  
                    // delete model
                // edit model
                const [openEdit, setOpenEdit] = React.useState(false);
                const handleClickOpenEdit = (todo) => {
                    setDialogTodo(todo)
                    setOpenEdit(true);
                };
                const handleCloseEdit = () => {
                    setOpenEdit(false);
                };
                // const [editTodo,setEditTodo] = React.useState({
                //     title:dialogTodo.title,
                //     details:dialogTodo.details
                // })
                // عشان احل مشكلة الnull
                const [editTodo, setEditTodo] = React.useState({
    title: "",
    details: ""
});

React.useEffect(() => {
    if (dialogTodo) {
        setEditTodo({
            title: dialogTodo.title,
            details: dialogTodo.details
        });
    }
}, [dialogTodo]);

                function handleEditConfirm(){
                    const updateEditTodo = todos.map((t)=>{
                        if(t.id==dialogTodo.id){
                            return{...t,
                                title:editTodo.title,
                                details:editTodo.details}
                        }
                        else {return t;}
                    });
                    setTodos(updateEditTodo);
                    localStorage.setItem("todos",JSON.stringify(updateEditTodo));
                    handleCloseEdit();
                    showHideToast("تم التعديل بنجاح");
                }
                // edit model                    
    const todo = todosToBeShow.map((to)=>{
        return<ToDo key={to.id} todo={to} deleteClick={handleClickOpen}editClick={handleClickOpenEdit} />
    })

return (
    <>
        {/* Edit model */}
    <Dialog
        open={openEdit}
        onClose={handleCloseEdit}
        style={{direction:"rtl"}}
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        >
        <DialogTitle  id="dialog-title">
            {"عنوان المهمة"}
        </DialogTitle>
        <DialogContent>
            <TextField
                autoFocus
                margin="dense"
                id="name"
                label={todo.title}
                fullWidth
                variant="standard"
                value={editTodo.title}
                onChange={(e) => {setEditTodo({...editTodo,title:e.target.value })}}
            />
            <TextField
                autoFocus
                margin="dense"
                id="name"
                label="التفاصيل"
                fullWidth
                variant="standard"
                value={editTodo.details}
                onChange={(e) => {setEditTodo({...editTodo,details:e.target.value })}}
            />
        </DialogContent>
        <DialogActions>
            <Button onClick={handleCloseEdit} >رجوع</Button>
            <Button  autoFocus onClick={handleEditConfirm}>
                إضافة
            </Button>
        </DialogActions>
    </Dialog>
    {/* Edit model */}
        
    {/* Delete model */}
        <Dialog
            open={open}
            onClose={handleClose}
            style={{direction:"rtl"}}
            aria-labelledby="dialog-title"
            aria-describedby="dialog-description"
            >
            <DialogTitle  id="dialog-title">
                {"هل تريد حذف المهمة؟"}
            </DialogTitle>
            <DialogContent>
            <DialogContentText id="dialog-description">
                .لو ضغط موافق سيتم حذف المهمة بشكل نهائي ولن تستطيع استرجاعها
            </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} >رجوع</Button>
                <Button  autoFocus onClick={handleDeleteConfirm}>
                        حذف
                </Button>
            </DialogActions>
        </Dialog>
        {/* Delete model */}
        <Container maxWidth="sm"  >
            <Card sx={{ minWidth: 275 }} style={{maxHeight:"90vh",overflow:"scroll"}}>
        <CardContent>
        {/* the typography ===h1->h6 */}
        <Typography gutterBottom variant='h2' align='center' sx={{ color: 'text.secondary'}}>
            مهامي
            {/* الخط */}
            <Divider/>
        </Typography>
        {/* filter botton */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        <ToggleButtonGroup
        color="primary"
        value={displayTodosType}
        exclusive
        onChange={ChangeDisplayedType}
        aria-label="Platform"
        style={{direction:"ltr",marginTop:"5px"}}
    >
        <ToggleButton value="all">الكل</ToggleButton>
        <ToggleButton value="non-completed">الغير منجز</ToggleButton>
        <ToggleButton value="completed">المنجز</ToggleButton>
        
    </ToggleButtonGroup>
    </Box>
        {/* fillter botton */}
        {/* All To DO  */}
        {todo}
        {/* All To DO  */}
        {/* input+Add button */}
        <Grid container spacing={2} marginTop={"20px"}>
        {/* input*/}
        <Grid size={8}>
        <TextField
        fullWidth
        id="outlined-basic"
        label="عنوان المهمة"
        variant='outlined'
        value={titleInput}
        onChange={(event)=>{setTitleInput(event.target.value);}}
        />
        </Grid>
       {/* input */}
    
        {/* button */}
        <Grid size={4} >
        <Button fullWidth 
        style={{height:"100%"}}
        variant="contained"
        onClick={()=>{handleAddClick();}}
        disabled={titleInput.length<=0}
        >إضافة</Button>
        </Grid>
        {/* button */}
    </Grid>
          {/* input+Add button */}
    </CardContent>

    </Card>
        </Container>
    </>    
);
}
