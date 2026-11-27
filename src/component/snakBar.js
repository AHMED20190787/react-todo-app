import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function CustomizedSnackbars({open,massege}) {
    
return (
    <div>
        {/* <Button onClick={handleClick}>Open Snackbar</Button> */}
    <Snackbar open={open} >
        <Alert
            
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
        >
            {massege}
        </Alert>
    </Snackbar>
    </div>
);
}
