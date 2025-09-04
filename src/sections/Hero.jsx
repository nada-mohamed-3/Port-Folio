import PROFILE_PIC from '../assets/images/hero.jpg'
// import PROFILE_PIC from '../assets/images/hero-2.png'
import ICON_1 from '../assets/images/icon-html.png'
import ICON_2 from '../assets/images/icon-css.png'
import ICON_3 from '../assets/images/icon-js.png'
import ICON_4 from '../assets/images/icon-react.png'
// import { STATS } from '../utils/data'
// import StatInfoCard from '../components/StatInfoCard'
import { Link } from 'react-scroll'



export default function Hero() {
  return (
    <section id='hero' className='container mx-auto px-8'>
      <div className="flex flex-col lg:flex-row gap-14 items-center justify-between mt-[80px]">
        
        <div className="order-2 lg:order-1 text-center lg:text-left mt-16 lg:mt-0">

          <h3 className="text-xl lg:text-2xl font-medium text-black">👋 Hi, I'm Nada Mohamed</h3>
          <h1 className='w-full lg:w-[490px] text-4xl lg:text-5xl font-bold leading-[50px] lg:leading-[60px] mt-3 bg-gradient-primary bg-clip-text text-transparent'>
               Front-End Developer | Building clean & responsive web apps
            </h1>

          <p className="w-full lg:w-[500px] text-sm lg:text-base mt-4">
            I love turning ideas into responsive, user-friendly web experiences
          </p>

          <div className="flex justify-center lg:justify-start gap-4 md:gap-8 mt-6">
               <button className="flex-1 md:flex-none action-btn-outline btn-scale-anim">
                <Link 
                      to="projects" 
                      smooth 
                      spy 
                      offset={-80}
                >
                  View My Work
                </Link>
                </button>

               <button className="flex-1 md:flex-none action-btn btn-scale-anim">
                  <a 
                      href="/public/Nada-Mohamed-CV-ATS.pdf"
                      target="_blank"
                      rel="noopener noreferrer" 
                      >
                      Download Resume
                  </a>
                </button>
          </div>
        </div>

        <div className="w-[300px] md:w-[370px] h-[350px] md:h-[428px] bg-orange-100/50 rounded-3xl relative order-1 lg:order-2">
          <img src={PROFILE_PIC} className='profile-pic' alt="profile pic" />
          <img src={ICON_1} className='icon-img  -left-10 bottom-20 rotate-[1.75deg]' alt="icon 1" />
          <img src={ICON_2} className='icon-img left-5 md:left-10 -bottom-2 rotate-[2.75deg]' alt="icon 2" />
          <img src={ICON_3} className='icon-img left-[110px] md:left-[150px] -bottom-6 rotate-[3.75deg]' alt="icon 3" />
          <img src={ICON_4} className='icon-img left-[200px] md:left-[255px] -bottom-9 md:-bottom-10 rotate-[4.75deg]' alt="icon 4" />
        </div>
      </div>

      {/* <div className="flex gap-12 mt-16 md:mt-24 flex-wrap">
           {
            STATS.map((item)=>(
              <StatInfoCard key={item.id} count={item.count} label={item.label}/>
            ))
          }
      </div> */}
    </section>
  )
}
