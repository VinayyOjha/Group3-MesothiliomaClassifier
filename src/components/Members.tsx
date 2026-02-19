const Members = () => {
  return (
    <div className="space-y-6 text-sm leading-7">
      <h2 className="text-2xl font-semibold">Project Members</h2>

      <p>
        This laboratory assignment was completed collaboratively by the
        following members:
      </p>

      <div className="border border-black/20 rounded-md p-4">
        <ul className="space-y-3">
          <li>
            <span className="font-semibold">Shobhit Pal</span>  
            <div className="text-gray-600">
              Roll Number: 2024pgcsca009
            </div>
          </li>

          <li>
            <span className="font-semibold">Ayush Pandey</span>  
            <div className="text-gray-600">
              Roll Number: 2024pgcsca010
            </div>
          </li>

          <li>
            <span className="font-semibold">Vinay Ojha</span>  
            <div className="text-gray-600">
              Roll Number: 2024pgcsca011
            </div>
          </li>

          <li>
            <span className="font-semibold">Yuvraj Singh</span>  
            <div className="text-gray-600">
              Roll Number: 2024pgcsca011
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Members
