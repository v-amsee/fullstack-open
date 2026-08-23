import '../index.css';

const Notification=({newNotification})=>{
    if (newNotification==null)
        return null
    const className = newNotification.type==="error"? "error":"success"
    return(
        <div className={className}>
            {newNotification.message}
        </div>
    )
}

export default Notification