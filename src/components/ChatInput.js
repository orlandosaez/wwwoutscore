import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faMicrophone } from "@fortawesome/free-solid-svg-icons";
import Button from './button';
export default function ChatInput() {
    const [message, setMessage] = useState('');

    const handleSendMessage = () => {
        if (message.trim() !== '') {
            // onSendMessage(message);
            setMessage('');
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            // handleSendMessage();
        }
    };

    return (
        <div style={{ 
            border: '2px solid #e0e0e0',
            width: '100%',
            display: 'flex',
         }}
         className='rounded-4'>
            <input
                type="text"
                placeholder={'Type a message...'}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={handleKeyDown}
                className='rounded-4'
                style={{
                    width: '95%',
                    height: '50px',
                    border: 'none',
                    outline: 'none',
                    padding: '0 15px',
                    fontSize: '18px',
                    color: '#000',
                    backgroundColor: '#fff',
                }}
 
            >
            </input>
            <Button
                style={{
                    width: '5%',
                    height: '50px',
                    border: 'none',
                    outline: 'none',
                    backgroundColor: '#fff',
                    borderRadius: '0 5px 5px 0',
                }}
            >
                <FontAwesomeIcon icon={faMicrophone} />
            </Button>
            <Button
                style={{
                    width: '5%',
                    height: '50px',
                    border: 'none',
                    outline: 'none',
                    backgroundColor: '#fff',
                    borderRadius: '0 5px 5px 0',
                }}
                className={'mx-3'}
                onClick={handleSendMessage}
            >
                <FontAwesomeIcon icon={faPaperPlane} />
            </Button>

            

        </div>
    );
}
