import "../App.css";
import { IoSearchSharp } from "react-icons/io5";
import { IoMdCopy } from "react-icons/io";
import { FaHotel,FaTrainSubway,FaShip,FaPlane  } from "react-icons/fa6";

const categories = ["Hotel", "Kereta", "Kapal", "Pesawat"];
const filters = ["Semua", "Termurah", "Terbaik"];
const icons = [FaHotel,FaTrainSubway,FaShip,FaPlane];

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
                            {categories.map((category, index) => {
                                const Icon = icons[index];

                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        className="text-sm category-button m-2 bg-blue-400 hover:bg-blue-700 text-white font-medium py-1 px-3.5 rounded-full cursor-pointer transition">
                                    <Icon aria-hidden="true" />
                                    <span>{category}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <hr className="border-dotted"/>

                        <div className="flex flex-row flex-wrap">
                            {filters.map((filter, index) => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`m-2 ${
                                        index === 0
                                            ? "text-blue-500"
                                            : "text-gray-700"
                                    } bg-blue-200 hover:bg-blue-500 font-bold py-1 px-3 font-normal text-sm rounded-full cursor-pointer transition`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-center px-4 pb-5">
                            <div className="search-fields flex flex-row w-full">
                                <div className="flex flex-col flex-1 min-w-0">
                                    <label htmlFor="location" className="flex flex-row ml-[2%] mb-2">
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
                                    <label htmlFor="date" className="flex flex-row ml-[2%] mb-2">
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
                                    <label htmlFor="guest" className="flex flex-row ml-[2%] mb-2">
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
                                            <IoSearchSharp />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="ticket-card bg-white ml-5 row-start-5 self-start p-5">
                        <h2 className="font-bold">
                            Diskon 7% Pemesanan Hotel Pertama
                        </h2>

                        <p>Valid for New Users in App Only</p>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <IoMdCopy className="text-sm" />
                                <h5 className="text-sm text-xs">ISTIRAHATAJA</h5>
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
                            Diskon 7% Pemesanan Pesawat Pertama
                        </h2>
                        <p>Valid for New Users in App Only</p>
                                                <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <IoMdCopy className="text-sm" />
                                <h5 className="text-sm text-xs">TERBANGYUK</h5>
                            </div>
                            <button
                                type="button"
                                className="text-xs text-gray-700 bg-blue-200 hover:bg-blue-400 font-medium py-1.5 px-2 rounded-md"
                            >
                                Copy
                            </button>
                        </div>
                    </div>

                    <div className="ticket-card bg-white mr-5 md:mr-20 row-start-5 self-start p-5">
                        <h2 className="font-bold">
                            Diskon 12% Pemesanan Kapal Pertama
                        </h2>
                        <p>Valid for New Users in App Only</p>
                                                <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <IoMdCopy className="text-sm" />
                                <h5 className="text-sm text-xs">JALANYUK</h5>
                            </div>
                            <button
                                type="button"
                                className="text-xs text-gray-700 bg-blue-200 hover:bg-blue-400 font-medium py-1.5 px-2 rounded-md"
                            >
                                Copy
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="main-content my-10">
                <div className="grid grid-cols-2 grid-rows-2 gap-4">
                    <div className="bg-blue-500 row-span-4 card1 rounded-xl text-white">
                        <label htmlFor="">Raja Ampat</label>
                    </div>
                    <div className="bg-blue-500 row-span-4 card2 rounded-xl text-white">
                        <label htmlFor="">Candi Borobudur</label>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Home;