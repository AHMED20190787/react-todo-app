import { createContext,useContext,useState } from "react";
import CustomizedSnackbars from '../component/snakBar';
export const ToastContext = createContext({});

export const ToastProvider=({children})=>{
    const [open, setOpen] = useState(false);
    const [massege, setMassege] = useState("");

    const showHideToast = (massege) => {
            setMassege(massege);
            setOpen(true);
            setTimeout(()=>{
                setOpen(false)
                },2000)
            };
    return(
        <ToastContext.Provider value={{showHideToast}}>
        <CustomizedSnackbars open={open} massege={massege}/>
        {children}
        </ToastContext.Provider>
    )
}
// export const useToast =() =>{
//     return useContext(ToastContext);
// }
