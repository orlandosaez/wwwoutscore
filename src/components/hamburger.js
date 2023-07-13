import React from "react";
import logo from "../assest/img/logo.png";
// import articleimg from '../../Assets/img/articleimg.svg'
// import Chart from '../Chart'
// import articleimg2 from '../../Assets/img/articleimg.png'
import avatar from '../assest/img/avatar.png'
// import PageTopNav from './header'

  const hamburger = () => {


  let nav = document.getElementById('sidebar');
  let mobilelogo = document.getElementById('mobilelogo');

  if (mobilelogo !== null) {
    mobilelogo.classList.toggle('d-none');
  }

  nav.classList.toggle('d-none');
  nav.classList.toggle('fixed-top');

  // Check if nav has style property height
  if (nav.style.height) {
    nav.style.removeProperty('height');
  } else {
    nav.style.height = '100vh';
  }

  // Add event listener to hide menu when clicking outside of it
  document.addEventListener('click', (event) => {
    const isClickInside = nav.contains(event.target);
    const isHamburger = event.target.classList.contains('fa-bars');
    if (!isClickInside && !isHamburger) {
      nav.classList.add('d-none');
      nav.classList.remove('fixed-top');
      if (mobilelogo !== null) {
        mobilelogo.classList.add('d-none');
      }
      // Remove height property when hiding menu
      nav.style.removeProperty('height');
    }
  });
};

export default function FrontPage() {
    let firstname = 'Muhammad';

    const people = [
      {
        img: avatar,
        name: 'Muhammad',
        datetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString(),
        type: 'Buy',
        pair: 'USDEUR',
        entry: 1500,
        closing: 1600,
        stoplimit: 1400,
      },
      {
        img: avatar,
        name: 'Muhammad',
        datetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString(),
        type: 'Sell',
        pair: 'USDEUR',
        entry: 1500,
        closing: 1600,
        stoplimit: 1400,
      },
      {
        img: avatar,
        name: 'Muhammad',
        datetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString(),
        type: 'Buy',
        pair: 'USDEUR',
        entry: 1500,
        closing: 1600,
        stoplimit: 1400,
      },

    ]
    // const articleList = [
    //   {
    //     title:'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    //     img : {articleimg},
    //     publisher:'Reuters',
    //     publishdatetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString()
    //   },
    //   {
    //     title:'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    //     img : {articleimg},
    //     publisher:'Reuters',
    //     publishdatetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString()
    //   },
    //   {
    //     title:'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    //     img : {articleimg},
    //     publisher:'Reuters',
    //     publishdatetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString()
    //   },
    //   {
    //     title:'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    //     img : {articleimg},
    //     publisher:'Reuters',
    //     publishdatetime: new Date(new Date() - Math.floor(Math.random() * 10000000000)).toLocaleString()
    //   },
    // ];
  
  //   let Currency = 'USCAD'
  // return (
  //   <Fragment>
  //       <div className="d-flex col-lg-11 col-md-10 col-12 ">
  //       <h3 className='fa fa-bars d-sm-block d-md-none mt-3 ' onClick={()=>hamburger()}></h3>
  //               <div className="me-auto p-3 ">
  //                 <img src={logo} alt='logo' className='d-md-none'/>
  //                 <h1 className="fw-bold d-none d-md-block d-sm-none">Welcome Back , <b className='text-warning'>Muhammad</b></h1>
  //               </div>
               
  //               <div className="p-3">
  //                 <a href="#"><i class="fa-solid fa-magnifying-glass"></i></a>
  //                 </div>
  //                 <div className="p-3" >
  //                   <a href="#"><i className="fa-regular fa-bell" ></i></a>
  //                 </div>
  //                 <div className=" p-2 nav-link rounded-4">
  //                   <img src={avatar} alt="fkm" style={{ maxHeight:'7vh', maxWidth:'7vh' }}></img>
  //                   <b className=' d-none d-md-block d-sm-none'>Muhammad</b><i className='fa fa-angle-down d-none d-md-block d-sm-none'></i>
  //                 </div>
                 
  //             </div>
  //             <h3><b className='d-md-none d-sm-block'>Dashboard</b></h3>
  //             <br />
  //             <br />

  //       {/* price chart */}
  //       {/* <Chart/> */}

  //       <div className='container'>
  //         <div className='row'>
  //           <div className='col-md-4 rounded shadow-lg my-2' >
  //             <div className='navbar'>
  //               <div className='navbar-brand'>
  //                 <h3 className='fw-bold'>Trending</h3>
  //               </div>
  //             </div>

  //                 <div style={{ overflowY:'scroll', maxHeight:'50vh' , minHeight:'50vh'}} id='verticalscroll'>
  //                   {articleList.map((article, index) => (
  //                     <div className='row m-1'>
                      
  //                       <div className='col-6'>
  //                       <img src={articleimg} alt="articleimg" style={{ height:'7vh', width:'7vh' }} />
  //                         <h6 className='fw-bold'><a href='#' className='text-decoration-none'>{article.title.length > 25 ? article.title.slice(0, 25) + '...' : article.title}</a></h6>
  //                         <p className='text-muted'>{article.publisher}</p>
  //                         <p className='text-muted'>{article.publishdatetime}</p>
  //                         <hr/>
  //                       </div>
  //                       <div className='col'>
  //                         {/* <p></p> */}
  //                         <img className='img-fluid rounded rounded-4 ' src={articleimg2} alt='article'></img>
  //                       </div>
  //                     </div>
  //                   ))
  //                   }
  //                 </div>  

  //           </div>
  //           <div className='col rounded shadow-lg m-1 p-3 my-2'>
  //             <h1 className='fw-bold m-3'>Signal Portal</h1>
  //           <table className="table table-responsive-sm ">
  //                     <tbody>
  //                       <tr className="py-5 text-gray ">
  //                         <th >Name</th>
  //                         <th>Date/Time</th>
  //                         <th>Type</th>
  //                         <th>Pair</th>
  //                         <th>Entry</th>
  //                         <th>Closing</th>
  //                         <th>Stop Limit</th>
  //                       </tr>
  //                       {people.map((person,index)=>{
  //                         return(
  //                         <tr className="py-5">
  //                           <td className="inline-block">
  //                             <div className="d-flex">
  //                               <img
  //                                 src={person.img}
  //                                 alt="Avatar"
  //                                 style={{ maxHeight: "7vh", maxWidth: "7vh"  }}
  //                                 className="img-fluid "
  //                               />
  //                               <p className="fw-bold p-1 px-3">{person.name}</p>
  //                             </div>
  //                           </td>
  //                           <td>{new Date(person.datetime).toLocaleDateString('en-US', {day: 'numeric', month: 'long', year: 'numeric'})}</td>
  //                           <td className='fw-bold'>{person.type}</td>
  //                           <td>{person.pair}</td>
  //                           <td className='fw-bold'>{person.entry}</td>
  //                           <td className='fw-bold'>{person.closing}</td>
  //                           <td className='fw-bold'>{person.stoplimit}</td>
  //                         </tr>)
  //                       })}
 
                        
  //                     </tbody>
  //                   </table>
  //           </div>
  //         </div>
  //       </div>
  //   </Fragment>
  // )
}

export {hamburger}
