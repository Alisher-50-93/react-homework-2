import { useEffect, useState } from 'react'

const Users = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch('https://dummyjson.com/recipes?limit=28')
      .then(res => res.json())
      .then(data => setUsers(data.recipes))
  }, [])

  const filteredUsers = users.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>

      <div className="p-5">
        <input
          type="text"
          placeholder="Search recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#eee] p-2 rounded w-[300px]"
        />
      </div>

      <div className='grid grid-cols-4 gap-5 p-5'>
        {filteredUsers.map(item => (
          <div
            key={item.id}
            className='w-[300px] h-[150px] border border-[#eee] items-center flex shadow-[0px_21px_11px_-6px_#eee] hover:scale-110 duration-300'
          >
            <div className="w-[200px] text-center mt-4 ml-[10px]">
              <p className="text-sm text-gray-500 mt-2">
                {item.prepTimeMinutes} ming
              </p>

              <h2 className="text-xl font-bold text-[13px]">
                {item.name}
              </h2>

              <span className="text-[10px]">
                {item.mealType}
              </span>
            </div>

            <div className="w-[400px] flex justify-center">
              <img
                src={item.image}
                alt=""
                className="w-28 h-28 rounded-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Users