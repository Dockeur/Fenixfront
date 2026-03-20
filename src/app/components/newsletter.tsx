
const Newsletter: React.FC = () => {

    return (
        <div className="w-full md:h-[215px] h-auto bg_orange py-10">
            <div className="w-full h-full container flex md:flex-row flex-col md:justify-between justify-center md:gap-0 gap-5 items-center">
                <div className="text-white md:w-[434px] flex flex-col gap-3">
                    <h3 className="lg:text-[28px] text-[20px] font-bold">Souscrivez à notre newsletter
                        pour ne rien manquer</h3>
                    <p>Restez informé de toutes nos dernières nouvelles, conseils,
                        et réalisations en vous inscrivant à notre newsletter</p>
                </div>
                <div className="flex md:flex-row flex-col gap-4 w-full md:w-auto  text-white">
                    <input type="text" className="md:w-[249px] w-full border-b border-white  px-3 placeholder-white-50" 
                    placeholder="Votre Email"
                    />
                    <button className="text-[13px] bg-black rounded-[5px] md:w-[115px] w-full h-[38px]">je m’inscris </button>
                </div>
            </div>
        </div>
    )
}

export default Newsletter