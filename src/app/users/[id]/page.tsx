
import React from 'react'

export async function getUser(id) {
    const res = await fetch(`http://localhost:3000/api/users/${id}`)
    return res.json()
}


const page = async ({ params }) => {
const {id} = params
const user = await getUser(id)
console.log(user)
    return (
        <>
            <h1>Hello</h1>
            {user.result.firstName}
        </>
    )
}

export default page