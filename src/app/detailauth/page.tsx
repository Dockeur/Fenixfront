import Newsletter from "../components/newsletter"
import MainLayout from "../components/partials/mainlayout"
import Biography from "./biography"


const page: React.FC = () => {
    return (
        <div className="bg_orange">
            <MainLayout>
                <div className="w-full h-auto mt-28">
                    <div className="w-full h-[228px] bg-[#F6D86080]/50">
                        <div className="w-full container h-full flex items-center md:text-[48px] text-[35px] font-bold">
                            <span className="w-[340px]">    Hamed
                                Abdel-Samad</span>
                        </div>
                    </div>

                    <Biography/>

                    <div className="w-full h-auto bg-white">
                        <div className="w-full h-auto container flex flex-col items-center justify-center gap-8 py-20">
                            <h2 className="md:text-[40px] text-[30px] font-bold text-center lg:h-[112px]">Souhaiterais-tu devenir aussi auteur chez nous ?</h2>
                            <button className="font-bold text-white md:w-[364px] h-[52px] p-[15px] rounded-[5px] bg_gray cursor-pointer text-[13px] md:text-[16px]">OUI JE VEUX PARTAGER MON LIVRE</button>
                        </div>
                    </div>
                    <Newsletter />
                </div>
            </MainLayout>
        </div>
    )
}

export default page