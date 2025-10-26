import React from 'react';

const CategoryBlog = ({ blogs, categoryId }) => {
    const filterBlogs = categoryId ? blogs.filter(blog => blog.category_id == categoryId) : blogs
    return (
        <div className='mt-4'>
            <div>
                {
                    filterBlogs.map(blog => (
                        <div className='items-center mb-4 border border-gray-200 rounded-md p-3 flex  gap-3'>
                            <img className='w-20 rounded-md' src={blog.image} alt="" />
                            <div>
                                <p>{blog.title}</p>

                                <div className=' '>
                                    <p>{blog.author}</p>
                                    <div>
                                        {/* You can open the modal using document.getElementById('ID').showModal() method */}
                                        <button className="btn btn-xs px-2 py-1 bg-[#5C84FA] text-white justify-center  rounded-md  cursor-pointer font-normal" onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}>Read Blog</button>
                                        <dialog id={`modal_${blog.id}`} className="modal">
                                            <div className="modal-box max-w-6xl h-fit ">
                                                <form method="dialog">
                                                    {/* if there is a button in form, it will close the modal */}
                                                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                                </form>



                                                <div>
                                                    <div>
                                                        <div className="card card-side  shadow-sm">
                                                            <img className='w-64 rounded-md h-64 content-center'
                                                                src={blog.image} alt="Movie" />
                                                            <div className="px-4 my-6 flex flex-col justify-between" >
                                                                <h2 className="card-title text-xl">{blog.title}</h2>
                                                                <div className="flex gap-6 text-gray-500">
                                                                    <p>{blog.author}</p>
                                                                    <p>{blog.date}</p>
                                                                </div>
                                                                <p className="text-gray-500"> {blog.long_description} </p>
                                                                <div className="flex items-center justify-between">

                                                                    <div className="flex gap-4 items-center text-xs text-gray-500">
                                                                        <p>Read Time {blog.read_time} Minuts</p>
                                                                        <p> Total Views {blog.views}</p>
                                                                    </div>

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </dialog>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default CategoryBlog;