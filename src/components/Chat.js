import React from 'react'
import ChatInput from './ChatInput'
import Button from './button'
export default function Chat() {
    return (
        <div className="col-md-9 " id='yoyo' style={{ }}>
            <Button
                style={{
                    // backgroundColor: '#00FF96',
                }}
                className={'btn  btn-md rounded-4 m-3 chatbutton'}
            >
                <span style={{ color:'#168356' }}>What can I do for you?</span>
            </Button>

            <Button
                style={{ border: '1px solid rgba(42, 142, 99, 0.29)'  }}
                className={'btn  btn-md rounded-4 m-3 chatbutton'}
            >
                <span style={{ color:'#168356' }}>How can we talk?</span>   
            </Button>


            <div className='d-flex 
            flex-column
            justify-content-center
            align-items-center
            px-4 py-2 '
            >
                
                <ChatInput />
                <p style={{ 
                    color:'#94989E',
                    fontSize:'12px',
                 }}
                 className='m-2'>Laim may display inaccurate or offensive information that doesn't represent Laim views.</p>
            </div>
        </div>
    )
}
