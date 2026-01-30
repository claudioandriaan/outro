import Header from "../components/Header";
import logo from "../assets/logo.svg";
import { useState, useEffect } from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";



export default function Home() {
    const releasesData = [
        
            {
                "id": 1,
                "title": "Midnight Echoes",
                "artist": "Nova Pulse",
                "genre": "Electronic",
                "price": 19.99,
                "release_date": "2026-01-10",
                "description": "A deep electronic journey with atmospheric synths and driving basslines.",
                "image_url": "data:image/jpeg;base64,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"
            },
            {
                "id": 2,
                "title": "Urban Frequency",
                "artist": "Beat District",
                "genre": "House",
                "price": 24.50,
                "release_date": "2026-01-15",
                "description": "Modern house grooves crafted for dance floors and late-night sessions.",
                "image_url": "data:image/jpeg;base64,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"
            },
            {
                "id": 3,
                "title": "Analog Dreams",
                "artist": "RetroWave",
                "genre": "Synthwave",
                "price": 29.00,
                "release_date": "2026-01-22",
                "description": "Vintage analog textures blended with futuristic melodies.",
                "image_url": "data:image/jpeg;base64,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"
            }
            

    ];

    const [releases, setReleases] = useState([]);
    const [selectedRelease, setSelectedRelease] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

    // simulate API fetch
     useEffect(() => {
        setTimeout(() => {
            setReleases(releasesData);
        }, 500);
    }, []);
   
    {/* API => http://localhost:5000/api/releases */}
    {/*useEffect(() => {
        fetch("http://localhost:5000/api/releases")
            .then(res => res.json())
            .then(data => setReleases(data))
            .catch(err => console.error(err));
        }, 
    []); */}


    const openModal = (release) => {
        setSelectedRelease(release);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setSelectedRelease(null);
    };


    return (
        <div>
            <Header />
            <main>
                <div className="flex justify-center items-center w-full h-[600px] mt-[100px]">
                    <img src={logo} className="item-center p-[50px] md:p-[150px]" alt="Homepage Image" />
                </div>

                {/* Releases */}
                <div id="releases" className="w-[90%] mx-auto h-auto md:h-screen md:mt-[50px] mb-[50px] md:pt-[150px] pt-[120px]">
                    <h2 className="flex justify-center items-center uppercase text-[24px] font-bold mb-[30px]">
                        Releases
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        {releases.map((release) => (
                        <div
                            key={release.id}
                            onClick={() => openModal(release)}
                            className="bg-white p-4 rounded shadow hover:cursor-pointer hover:shadow-lg transition"
                        >
                            <img
                            src={release.image_url}
                            alt={release.title}
                            className="w-full h-auto rounded mb-2 hover:opacity-[0.5]"
                            />
                            <h3 className="text-lg font-semibold">{release.title}</h3>
                            <p className="text-gray-600">{release.artist}</p>
                            <p className="text-gray-600">{release.release_date}</p>
                        </div>
                        ))}
                    </div>
                </div>

                {/* Modal */}
                {isOpen && selectedRelease && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-[90%] md:w-[500px] relative">

                    <button
                        onClick={closeModal}
                        className="absolute top-3 right-3 text-gray-500 hover:text-black"
                    >
                        ✕
                    </button>

                    <img
                        src={selectedRelease.image_url}
                        alt={selectedRelease.title}
                        className="w-full rounded mb-4"
                    />

                    <h3 className="text-2xl font-bold mb-2">
                        {selectedRelease.title}
                    </h3>

                    <p className="text-gray-700 mb-1">
                        <strong>Artist:</strong> {selectedRelease.artist}
                    </p>

                    <p className="text-gray-700 mb-1">
                        <strong>Date:</strong> {selectedRelease.release_date}
                    </p>

                    <p className="text-gray-700 mb-1">
                        <strong>Genre:</strong> {selectedRelease.genre}
                    </p>

                    <p className="text-gray-700 mb-2">
                        <strong>Price:</strong> {selectedRelease.price}
                    </p>

                    <p className="text-gray-600">
                        {selectedRelease.description}
                    </p>

                    </div>
                </div>
                )}

                
                <div className="w-full h-[50px] "></div>

                {/* Contact Section */ }
                <div id="contact" className="w-full md:h-[580px] h-auto mx-auto md:px-[100px] px-[30px] pt-[60px]">
                    {/* Header */}
                    <div className="text-start mb-12">
                        <h2 className="text-2xl md:text-6xl font-bold text-white pl-4 mb-4">
                        Contact Us
                        </h2>
                        <p className="text-start text-white/80  mx-auto pl-4">
                        Please feel free to contact us and we will get back to you as soon as possible.
                        </p>
                    </div>

                    {/* Content Grid */}
                    <div className="grid md:grid-cols-2 gap-2 items-start md:w-full w-[90%] mx-auto">
                        {/* Form */}
                        <form className="flex flex-col gap-2 md:p-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="p-3 rounded bg-white text-black outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="p-3 rounded bg-white text-black outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows="5"
                                className="p-3  bg-white text-black outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                className="bg-white text-black p-3 rounded font-semibold hover:bg-gray-200 transition"
                            >
                                Send Message
                            </button>
                        </form>

                        {/* Contact Info */}
                        <div className="text-white space-y-4 text-sm md:text-[15px] pt-5 md:pb-2 pb-6">
                            <p><strong>Visit us:</strong> 310 G 224 Ampatana Antsirabe</p>
                            <p><strong>Call us:</strong> +261 34 55 504 44</p>
                            <p><strong>Email:</strong> claudio.andriaan@gmail.com</p>
                            <div className="flex space-x-4 mt-4">
                                <a href="https://www.facebook.com/claudio.andrinyaina/" target="_blank" rel="noopener noreferrer">
                                    <Facebook size={20} />
                                </a>
                                <a href="https://www.instagram.com/claudio.andrinyaina/" target="_blank" rel="noopener noreferrer">
                                    <Instagram size={20}  />
                                </a>
                                <a href="https://www.twitter.com/claudio.andrinyaina/" target="_blank" rel="noopener noreferrer">
                                    <Twitter size={20} />
                                </a> 
                                </div>
                             </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center text-[#000]  py-5">
                        <p className="text-sm">&copy; {new Date().getFullYear()} Outrovaert. All rights reserved, Website created by <span className="text-[#0d4b4f]">Claudio Andriniaina</span>.</p>
                    </div>

            </main>
        </div>
    );
}