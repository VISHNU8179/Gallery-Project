import react from 'react';

const Card = (props) => {
    return (
        <>
          <a href={props.elem.url} target='_blank'>
            <div className="h-40 w-44 rounded-xl overflow-hidden">
              <img src={props.elem.download_url} className='w-full h-full object-cover'/>
  
              <h2 className='text-lg font-bold'>{props.elem.author}</h2>
            </div>
        </a>
        </>
    )
}
export default Card;