import React, { useMemo, useState } from 'react'

const CinemaSeatBooking = ({ layout = {
  rows: 8,
  seatsPerRow: 12,
  aislePositions: [3, 9]
},
  seatTypes = {
    regular: { name: "Regular", price: 150, rows: [0, 1, 2], color: 'green' },
    premium: { name: "Premium", price: 250, rows: [3, 4, 5], color: 'blue' },
    vip: { name: "VIP", price: 350, rows: [6, 7], color: 'red' }
  },
  bookedSeats = [],
  currency = "INR",
  onBookingComplete = (bookingDetails) => {
    console.log("Booking Complete:", bookingDetails)
  },
  title = "Cinema Seat Booking",
  Subtitle = "Book your seats now!" }) => {
  const initializeSears = useMemo(() => {
    const seats = [];
    for(let row=0;row<layout.rows;row++){
      const seatRow = [];
      const seatTypeInfo = getSeatType(row);
      for(let seat=0;seat<layout.seatsPerRow;seat++){
        const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
        seatRow.push({
          id: seatId,
          row,
          seat,
          type: seatTypeInfo.type || "regular" ,
          price: seatTypeInfo.price || 150,
          status: bookedSeats.includes(seatId) ? 'booked' : 'available',
          selected: false
        }); 
      }
      seats.push(seatRow);
    }
    return seats;
  }, [layout, seatTypes, bookedSeats]);
  const [seat, setSeats] = useState(initializeSears);
  return (
    <div className='w-full min-h-screen bg-gray-50 p-4'>
      {/* Cinema Seat Booking Component */}
      <div className='max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-6'>
        <h1 className='text-2xl lg:text-3xl font-bold mb-2 text-gray-800 text-center mb-2'>{title}</h1>
        <p className='text-gray-600 text-center mb-6'>{Subtitle}</p>
        {/*Screen */}
        <div className='mb-8'>
          <div className='w-full h-6 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded-lg mb-2 shadow-inner'>
            <p className='text-center text-sm text-gray-500 font-medium'>Screen</p>
          </div>
        </div>
        {/* seat Map*/}
        <div className='mb-6 overflow-x-auto '>
          {
            seats.map((row,rowIndex)=>{
              return (
                 <div>
                  <div className='w-8 text-center font-bold text-gray-600 mr-4'>

                </div>
                <div>
              )
            })
          }
        </div>
        {/* legend*/}
        {/* summary*/}
        {/* book Button*/}
        {/* Screen*/}
      </div>
    </div>
  )
}

export default CinemaSeatBooking
