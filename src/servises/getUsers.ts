export async function getAllUsers() {
   const res =  await fetch(`${process.env.NEXT_API_RESPONSE}/users`)
    return res.json()
}

