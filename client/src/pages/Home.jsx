import "../App.css";
import { IoSearchOutline, IoMdCopy } from "react-icons/io";

const categories = ["Hotel", "Kereta", "Kapal", "Pesawat"];
const filters = ["Semua", "Termurah", "Terbaik"];

function Home() {
    return (
        <>
            <header className="flex flex-col header-banner">
                <div className="pt-6 flex justify-center items-center">
                    <img
                        className="w-50 h-auto"
                        src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/fbab4f587da2242fbe9858fe3e5ba717.svg"
                        alt="Travel Logo"
                    />
                </div>

                <div className="grid grid-cols-3 gap-4 items-start w-4/5 mx-auto mt-auto mb-[5%]">
                    <div className="search-card rounded-lg bg-white col-span-3 row-span-2 row-start-2">
                        <div className="flex flex-wrap">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    className="m-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer transition"
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <hr />

                        <div className="flex flex-row flex-wrap">
                            {filters.map((filter, index) => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`m-2 ${
                                        index === 0
                                            ? "text-blue-600"
                                            : "text-gray-700"
                                    } bg-blue-200 hover:bg-blue-400 font-bold py-2 px-4 rounded-full cursor-pointer transition`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-center px-4 pb-5">
                            <div className="search-fields flex flex-row w-full">
                                <div className="flex flex-col flex-1 min-w-0">
                                    <label htmlFor="location" className="ml-[2%] mb-2">
                                        Kota, tujuan, atau nama hotel
                                    </label>

                                    <input
                                        id="location"
                                        type="text"
                                        placeholder="Cari kota atau hotel"
                                        className="search-input p-2 h-10 w-full border rounded-l-lg text-gray-700"
                                    />
                                </div>

                                <div className="flex flex-col flex-1 min-w-0">
                                    <label htmlFor="date" className="ml-[2%] mb-2">
                                        Tanggal Check-in & Check-out
                                    </label>

                                    <input
                                        id="date"
                                        type="text"
                                        placeholder="Pilih tanggal"
                                        className="search-input p-2 h-10 w-full border text-gray-700"
                                    />
                                </div>

                                <div className="flex flex-col flex-1 min-w-0">
                                    <label htmlFor="guest" className="ml-[2%] mb-2">
                                        Tamu dan Kamar
                                    </label>

                                    <div className="flex w-full">
                                        <input
                                            id="guest"
                                            type="text"
                                            placeholder="2 Tamu, 1 Kamar"
                                            className="search-input p-2 h-10 w-full min-w-0 border text-gray-700"
                                        />

                                        <button
                                            type="button"
                                            aria-label="Cari"
                                            className="search-button flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white h-10 w-12 shrink-0 rounded-r-lg"
                                        >
                                            <IoSearchOutline className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="ticket-card bg-white ml-5 row-start-5 self-start p-5">
                        <h2 className="font-bold">
                            Up to 7% for First Hotel Booking
                        </h2>

                        <p>Valid for New Users in App Only</p>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <IoMdCopy className="text-sm" />
                                <h5 className="text-sm">JALANYUK</h5>
                            </div>

                            <button
                                type="button"
                                className="text-xs text-gray-700 bg-blue-200 hover:bg-blue-400 font-medium py-1.5 px-2 rounded-md"
                            >
                                Copy
                            </button>
                        </div>
                    </div>

                    <div className="ticket-card bg-white mx-2 row-start-5 self-start p-5">
                        <h2 className="font-bold">
                            Up to 7% for First Hotel Booking
                        </h2>
                        <p>Valid for New Users in App Only</p>
                    </div>

                    <div className="ticket-card bg-white mr-5 md:mr-20 row-start-5 self-start p-5">
                        <h2 className="font-bold">
                            Up to 7% for First Hotel Booking
                        </h2>
                        <p>Valid for New Users in App Only</p>
                    </div>
                </div>
            </header>

            <main className="main-content">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="h-24 bg-blue-500 flex items-center justify-center text-white">
                        1
                    </div>

                    <div className="h-24 bg-red-500 flex items-center justify-center text-white">
                        2
                    </div>

                    <div className="h-24 bg-yellow-500 flex items-center justify-center">
                        3
                    </div>
                </div>
            </main>
        </>
    );
}

export default Home;