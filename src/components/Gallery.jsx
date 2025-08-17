import React from 'react'

function Gallery() {
  return (
    <div>
        <h1 className='text-center m-4'>Gallery</h1>

        <div className='d-flex justify-content-center align-items-center my-3'>
            <div className='border border-5 me-2'>
                <img src="https://p0.piqsels.com/preview/773/598/539/furniture-living-room-modern-interior-design.jpg" alt="" height={'250px'} width={'300px'}/>
            </div>
            <div className='border border-5 me-2'>
                <img src="https://media.gettyimages.com/id/1065832096/video/modern-apartment-living-room.jpg?s=640x640&k=20&c=2zA1Ao-W52345qlQ4hytH-QhFk54ukQ7MMi2IB-YjZE=" alt="" height={'250px'} width={'300px'} />
            </div>
            <div className='border border-5 me-2'>
                <img src="https://static.vecteezy.com/system/resources/thumbnails/032/509/820/large/bedroom-with-armchair-and-home-decor-modern-beige-interior-background-3d-rendering-illustration-3d-visualization-high-quality-4k-footage-video.jpg" alt="" height={'250px'} width={'300px'} />
            </div>
            <div className='border border-5 me-2'> 
                <img src="https://www.shutterstock.com/shutterstock/videos/1109857487/thumb/1.jpg?ip=x480" alt=""  height={'250px'} width={'300px'}/>
            </div>
        </div>

        <div className='d-flex justify-content-center align-items-center my-3'>
            <div className='border border-5 me-2'>
                <img src="https://i.pinimg.com/736x/98/a6/d2/98a6d2e6ce843273acb4b99dc409bbbe.jpg" alt="" height={'250px'} width={'300px'}/>
            </div>
            <div className='border border-5 me-2'>
                <img src="https://media.gettyimages.com/id/1990444472/photo/scandinavian-style-cozy-living-room-interior.jpg?s=612x612&w=gi&k=20&c=JHHs1rEaT58OgzYE7Xxq-5qKTvjvQARn5_RBcRP0KLQ=" alt="" height={'250px'} width={'300px'} />
            </div>
            <div className='border border-5 me-2'>
                <img src="https://c4.wallpaperflare.com/wallpaper/973/1004/995/interior-design-room-carpets-couch-wallpaper-preview.jpg" alt="" height={'250px'} width={'300px'} />
            </div>
            <div className='border border-5 me-2'> 
                <img src="https://media.gettyimages.com/id/1398606357/video/modern-bedroom-in-a-luxury-villa.jpg?s=640x640&k=20&c=f_jyf_-oZjsLapknK0Z5Cu3Yt7eDFhuL3W-s-ayJX6U=" alt=""  height={'250px'} width={'300px'}/>
            </div>
        </div>
    </div>
  )
}

export default Gallery