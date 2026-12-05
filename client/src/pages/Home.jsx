import "../App.css"; 
function Home() {
    return (
        <>
        <header className="header-banner">
            <div className="pt-6 flex justify-center items-center ">
                <img className="w-50 h-auto" src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/fbab4f587da2242fbe9858fe3e5ba717.svg" alt="" />
            </div>
            <div className="grid grid-cols-3 gap-4 items-start">
                <div className="items-start rounded-lg mx-20 bg-white col-span-3 row-span-2 row-start-2">
                    <button class="m-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Hotel
                    </button>
                    <button class="m-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Kereta
                    </button>
                    <button class="m-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Kapal
                    </button>
                    <button class="m-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Pesawat
                    </button>
                    <div>
                    </div>
                </div>
                <div className="ticket-card bg-white ml-20 row-start-5 self-start">
                    <h1>
                        Up to 7% for First Hotel Booking
                    </h1>
                    <p>
                        Valid for New Users in App Only
                    </p>
                </div>
                <div className="ticket-card bg-white mx-5 row-start-5 self-start">
                    <h1>
                        Up to 7% for First Hotel Booking
                    </h1>
                    <p>
                        Valid for New Users in App Only
                    </p>
                    <div className="h-2 card-ticket">

                    </div>
                </div>
                <div className="ticket-card bg-white mr-20 row-start-5 self-start">
                    <h1>
                        Up to 7% for First Hotel Booking
                    </h1>
                    <p>
                        Valid for New Users in App Only
                    </p>
                    <div>

                    </div>
                                        <h1>
                        Up to 7% for First Hotel Booking
                    </h1>
                    <p>
                        Valid for New Users in App Only
                    </p>
                </div>
            </div>
        </header>
        <main>
        </main>
        </>
    );
}

export default Home;