import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({open, children}){
    let dialog = useRef();
    useEffect(()=>{
        if(open){
            dialog.current.showModal();
        }
    },[open])
    return (
        createPortal(<dialog ref={dialog} className="w-1/2 h-1/2 rounded-lg">
            {children}
        </dialog>, document.getElementById('modal'))
    )
}