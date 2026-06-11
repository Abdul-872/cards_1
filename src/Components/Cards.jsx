import React from 'react'

function Cards({name, role}) {
  return (
    <div className="bg-red-500 w-full max-w-[18rem] h-[16rem] rounded-r-2xl overflow-hidden ">
        <div className="w-[full]  max-auto gap-1 h-[6rem] bg-green-500 relative">
            <img className="aspect-square rounded-full object-cover absolute w-20 h-20 object-cover left-1/2 -translate-x-1/2 bottom-[-3rem] border-2  border-green-500 aspect-square" src="https://imgs.search.brave.com/rsFbxf0Qzb7ot_f5AiCIhrtlsgwnbeHLxeDlp65iXMg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtdmVjdG9y/L2N1dGUtY29vbC1i/b3ktZGFiYmluZy1w/b3NlLWNhcnRvb24t/dmVjdG9yLWljb24t/aWxsdXN0cmF0aW9u/LXBlb3BsZS1mYXNo/aW9uLWljb24tY29u/Y2VwdC1pc29sYXRl/ZF8xMzg2NzYtNTY4/MC5qcGc_c2VtdD1h/aXNfaHlicmlkJnc9/NzQwJnE9ODA" alt="Card Image" />
        </div>
        <div className="text-center mt-12">
            <p>{name}</p>
            <p>Role: {role}</p>
        </div>

        </div>
  )
}

export default Cards
