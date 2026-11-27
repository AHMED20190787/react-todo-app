import ToDoList from './component/toDoList';
import './App.css';
import { createTheme,ThemeProvider } from '@mui/material/styles';
import { TodosContext } from './conext/todosContext';
import { ToastProvider } from './conext/toastContext';
import { v4 as uuid } from 'uuid';
import { useState } from 'react';

const theme = createTheme({
  typography:{
    fontFamily:["ArbicFont"]
  },
  palette:{
    primary:{
      main:"#dd2c00"
    },
  }
});
const intialTodos =[{
    id:uuid(),
    title:"عنوان المهمة",
    details:"تفاصيل المهمة",
    isCompleted :false
},
{
    id:uuid(),
    title:"عنوان المهمة",
    details:"تفاصيل المهمة",
    isCompleted :false
},
{
    id:uuid(),
    title:"عنوان المهمة",
    details:"تفاصيل المهمة",
    isCompleted :false
}]

function App() {
  const [todos,setTodos]=useState(intialTodos);
  // snak bar
  // const [open, setOpen] = useState(false);
  // const [massege, setMassege] = useState("");
  
  //     const showHideToast = (massege) => {
  //       setMassege(massege);
  //       setOpen(true);
  //       setTimeout(()=>{
  //           setOpen(false)
  //           },2000)
  //     };
  
      // const handleClose = (event, reason) => {
      // if (reason === 'clickaway') {
      //     return;
      // }
  
      // setOpen(false);
      // };
  
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
    <div className="App">
      {/* <CustomizedSnackbars open={open} massege={massege}/> */}
       {/* todos:todos,setTodos:setTodos */}
    <TodosContext.Provider  value={{todos,setTodos}}>
    <ToDoList/>
    </TodosContext.Provider>
    </div>
    </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
