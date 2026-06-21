import React, { useEffect, useState } from 'react'
import PromptMessage from './PromptMessage';
import ResponseMessage from './ResponseMessage';
import axios from 'axios';
const Chatbox = () => {
    const [loadingmessage, setLoadingMessage] = useState("🤖 AI is thinking hard…");
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(false);
    const handleFetchCoinDetails = async (prompt) => {
        setLoading(true);
        try {
            const { data } = await axios.post("http://localhost:9090/api/chat", { prompt });
            const response = { message: data.Message || data.message, role: "model" }
            const userPrompt = { message: prompt, role: "user" }
            setResponses(prev => [...prev, response])
            console.log("Success", data);
        } catch (error) {
            console.log("error", error);
        } finally {
            setLoading(false);
        }

    }
    useEffect(() => {
        if (loading) {
            setLoadingMessage("🤖 AI is thinking hard…");
            const timer = setTimeout(() => {
                setLoadingMessage("Almost ready to show results…");
            }, 2000); // 2 seconds delay

            return () => clearTimeout(timer);
        }

    }, [loading]);

    return (
        <div className="chatbox blur-background large-shadow z-50 bg-gray bg-opacity-70 w-[90vw] md:w-[70vw] lg:w-[40vw] pb-6 h-[85vh] shadow-2xl shadow-purple-500">
            <div className="h-[13%] pl-3 border-b border-gray-700 flex gap-x-4 items-center">
                <img className="rounded-full w-12 h-12" src="https://cdn.pixabay.com/photo/2023/05/29/18/53/cyborg-8026949_640.jpg" alt="" />
                <div>
                    <h1 className="text-lg font-semibold">AI Chat Bot</h1>
                    <p className="text-sm text-gray-400">Real Time Crypto Market Data</p>
                </div>
            </div>
            <div className='h-[77%]'>
                {responses.length ? <div className='flex flex-col py-5 px-5 overflow-y-auto h-full custom-scrollbar'>
                    {responses.map((item, index) =>
                        item.role == "user" ? <div className='self-end' key={index}>
                            <PromptMessage message={item.message} />
                        </div> : <div key={index}>
                            <ResponseMessage className="self-start" message={item.message} />
                        </div>)}
                    {/* {loading && <p> fetching data from server</p>} */}
                    {loading && <p>{loadingmessage}</p>}
                </div> : <div className='p-10 gap-5 h-full flex-col justify-center items-center'>
                    <p className='text-2xl'>Welcome to Crypto ChatBot</p>
                    <p className='text-gray-500'>What's in your mind?</p>
                </div>}

            </div>
            <div className='h-[10%] px-5'>
                <input
                    onKeyPress={(e) => {
                        if (e.key == "Enter") {
                            const userPrompt = { message: e.target.value, role: "user" }
                            setResponses(prev => [...prev, userPrompt])
                            handleFetchCoinDetails(e.target.value);
                            e.target.value = "";
                        }
                    }}
                    type='text' className='h-full rounded-full border-gray-700 border bg-transparent px-5 w-full outline-none' placeholder='Enter the text' />
            </div>
        </div>
    )
}

export default Chatbox