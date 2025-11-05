import { Route, Routes } from 'react-router-dom'
import Navbar from './Navbar/Navbar'
import Home from './assets/Homepage/Home'
import Act from './assets/Secondnav/Act'
import Corpor1 from './assets/Secondnav/Corpor1'
import Event from './assets/Secondnav/Event'
import Gift1 from './assets/Secondnav/Gift1'
import List1 from './assets/Secondnav/List1'
import Offers1 from './assets/Secondnav/Offers1'
import Plays from './assets/Secondnav/Plays'
import Secondnav from './assets/Secondnav/Secondnav'
import Sports from './assets/Secondnav/Sports'
import PageNotFound from './pageNotFound'
import Stream from './assets/Secondnav/Stream'

const App = () => {
  return (
    <div className='h-screen'>
      <Navbar />
      <Secondnav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/event' element={<Event />} />
        <Route path='/plays' element={<Plays />} />
        <Route path='/sports' element={<Sports />} />
        <Route path='/list1' element={<List1 />} />
        <Route path='/corpor1' element={<Corpor1 />} />
        <Route path='/offers1' element={<Offers1 />} />
        <Route path='/gift1' element={<Gift1 />} />
        <Route path='/act' element={<Act />} />
        <Route path='/stream' element={<Stream/>} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </div>
  )
}

export default App





















// import React from 'react'
// import Nav1 from './Components/Nav1'
// import Nav2 from './Components/Nav2'
// import Nav3 from './Components/Nav3'
// import Watch from './Components/Watch'
// import Mobiles from './Components/Mobiles'
// import Categories from './Components/Categories'
// import Brands from './Components/Brands'
// import Food from './Components/Food'
// import Footer from './Components/Footer'

// const App = () => {
//   return (
//     <div >
//       <Nav1 />
//       <Nav2 />
//       <Nav3 />
//       <Watch/>
//       <Mobiles/>
//       <Categories/>
//       <Brands/>
//       <Food/>
//       <Footer/>
//     </div>
//   )
// }

// export default App




// import React from 'react'
// import Nav from './Portfolio/Nav'
// import Profile from './Portfolio/Profile'
// import About from './Portfolio/about'
// import Skill from './Portfolio/Skill'
// import Contact from './Portfolio/Contact'

// const Portfolio = () => {
//     return (
//         <div className="min-h-screen text-white relative" style={{
//             background: "linear-gradient(180deg, #1a1a1d 0%, #2c2c34 100%)",
//             fontFamily: 'Poppins, sans-serif'
//         }}>
//             <div className="px-40 shadow-[0px_1px_1px_0_rgba(128,128,128,0.4)]">
//                 <Nav />
//             </div>

//             <section id="home" className="px-40 py-20">
//                 <Profile />
//             </section>

//             <section id="about" className="px-40 py-20 bg-[#24242b]">
//                 <About />
//             </section>

//             <section id="skills" className="px-40 py-25">
//                 <Skill />
//             </section>

//             <section id="contact" className="px-40 py-25 bg-[#24242b]">
//                 <Contact />
//             </section>
//         </div>
//     )
// }

// export default Portfolio








