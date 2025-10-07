import React, { useEffect, useState } from 'react'



const ChatData =
[
  {"id":1,"sender":"user","name":"Mohit Singh","message":"Hello!","timestamp":"2025-09-26T09:00:00Z","avatar":"https://i.pravatar.cc/150?img=1"},
//   {"id":3,"sender":"user","name":"Ananya Sharma","message":"Can you tell me a joke?","timestamp":"2025-09-26T09:01:00Z","avatar":"https://i.pravatar.cc/150?img=3"},
//   {"id":4,"sender":"bot","name":"ChatGPT","message":"Why did the scarecrow win an award? Because he was outstanding in his field!","timestamp":"2025-09-26T09:01:05Z","avatar":"https://i.pravatar.cc/150?img=2"},
//   {"id":5,"sender":"user","name":"Rohit Verma","message":"Haha, nice!","timestamp":"2025-09-26T09:02:00Z","avatar":"https://i.pravatar.cc/150?img=4"},
//   {"id":6,"sender":"bot","name":"ChatGPT","message":"Glad you liked it!","timestamp":"2025-09-26T09:02:05Z","avatar":"https://i.pravatar.cc/150?img=2"},
//   {"id":7,"sender":"user","name":"Priya Desai","message":"What's the weather like today?","timestamp":"2025-09-26T09:03:00Z","avatar":"https://i.pravatar.cc/150?img=5"},
//   {"id":8,"sender":"bot","name":"ChatGPT","message":"It’s sunny and 25°C outside.","timestamp":"2025-09-26T09:03:05Z","avatar":"https://i.pravatar.cc/150?img=2"}
]

function generateRandomName() {
  const firstNames = [
    "Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona", "George", "Hannah", "Isaac", "Julia"
  ];
  const lastNames = [
    "Smith", "Jones", "Williams", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor", "Anderson"
  ];

  // Get a random first name
  const randomFirstNameIndex = Math.floor(Math.random() * firstNames.length);
  const randomFirstName = firstNames[randomFirstNameIndex];

  // Get a random last name
  const randomLastNameIndex = Math.floor(Math.random() * lastNames.length);
  const randomLastName = lastNames[randomLastNameIndex];

  return `${randomFirstName} ${randomLastName}`;
}

// Example usage:
 // Outputs a random name like "Ethan Wilson"



const Chat = () => {
    const [Data, setData] = useState([]);

    const getData = async() => {
        let data ={
            "name":generateRandomName(),
            "id":"1",
            "message":"Hello!",
            "timestamp":"2025-09-26T09:00:00Z",
            "avatar":"https://i.pravatar.cc/150?img=1"},
        }
         await setData(prev=>[...prev,data]);
    }
   console.log(Data);
    useEffect(() => {
        setInterval(()=>{
            getData();
        },1000);
    }, []);

    return (
        <div className='flex justify-around items-center'>
            <div>
                <iframe width="760" height="515"
                    src="https://www.youtube.com/embed/U2YBT6yMTaw?si=bl6gE2eyroW_1-wI"
                    title="YouTube video player"
                    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <div>
                <div className='border-2 border-black w-[420px] h-[500px] overflow-y-scroll flex flex-col-reverse'>
                    <div>
                        {
                            Data?.map((Item,index)=>{
                                return(<>
                                <div className='flex'>
                                <img src={Item.avatar} className='h-10 rounded-2xl'/>
                                <span className='text-2xl ml-2'>{Item.name}</span>
                                </div>
                                <div className='text-2xl'>{Item.message}</div>
                                <div className='text-gray-600 text-[10px]'>{Item.timestamp}</div>
                                </>
                                )
                            })
                        }

                    </div>
                </div>

                <div className=''>
                    <input className='border-2 border-black w-[300px] p-2 m-2' type="text" />
                    <button className='border-2 border-black p-2 m-2'>Send</button>
                </div>
            </div>
        </div>
    )
}

export default Chat
