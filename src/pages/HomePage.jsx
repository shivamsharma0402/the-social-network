import { useEffect, useState } from "react";
import FeedPost from "../components/FeedPost";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";

import PostDetails from "../components/PostDetails";




export default function HomePage(){
    let [ open, setOpen ] = useState(false);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
    }, [open]);
    return (<>
        <div className="h-screen w-full">
            <PageHeader headingText="Feed"/>
            <div class="grid grid-cols-3 h-full">
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
                <FeedPost showDetails={() => setOpen(!open)} author_name="Shivam Sharma" />
            </div>
        </div>
        <Modal open={open}>
            <PostDetails />
        </Modal>
    </>)
}