
import { getAllUsers } from '@/servises/getUsers'
import { UNSTABLE_REVALIDATE_RENAME_ERROR } from 'next/dist/lib/constants'
import Link from 'next/link'
import React from 'react'

const page = async () => {
    const userList = await getAllUsers()
    // console.log(userList)
    return (
        <>
            {userList.map((item: any) => {
                return (
                    
                        <div className='border p-4' >
                            <h1><Link href={`/users/${item.id}`}> {item.firstName} </Link></h1>
                            <h1>{item.age}</h1>
                        </div>
                    
                )
            })}
        </>
    )
}

export default page