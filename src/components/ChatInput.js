import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faMicrophone } from "@fortawesome/free-solid-svg-icons";
import axios from 'axios';
import FormData from 'form-data';
import Button from './button';
import { useSelector } from 'react-redux/es/hooks/useSelector';
import { faSync } from '@fortawesome/free-solid-svg-icons';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

export default function ChatInput({chat,setchat,setisLoading,isLoading}) {

    

    const [auth_token,setauth_token] = useState(useSelector((state) => state.user.auth_token));
    const navigate = useNavigate();

    let data = new FormData();
    const [message, setMessage] = useState('');
    data.append('question', message);
    let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://www.outscore.com/api/agronomyBot',
        headers: { 
          'Authorization': `Bearer ${auth_token}`, 
        },
        data : data
      };
    

    const handleSendMessage = async (e) => {


        e.preventDefault();
        if(auth_token === null){
            toast.error("Please Login First", {
                position: toast.POSITION.TOP_RIGHT,
                
                });

            return;
        }

        setchat([...chat, { type:'req',message: message }]);
        setMessage('');
        setisLoading(true);
        await 
        axios.request(config)
        .then((response) => {
            let responseType = 'text';
            
            try {
                if(JSON.parse(response.data.responce).response){
                    console.log(JSON.parse(response.data.responce));
                    console.log(JSON.parse(response.data.responce).response);
                    responseType = JSON.parse(response.data.responce).type;
                }
            } catch (error) {
                
            }

            console.log('restype');
            console.log(responseType);

            let resp = { type: 'res', message: response.data.responce, responseType: responseType }

            if(responseType === 'table'){

                let headers = JSON.parse(response.data.responce).response.data.headers;
                let rows = JSON.parse(response.data.responce).response.data.rows;
                resp = { ...resp, headers: headers, rows: rows };
            }
            setchat((prevChat) => [...prevChat, resp]);
          })
          
        .catch((error) => {
          console.log(error);
        }).finally(()=>{
            setisLoading(false);
        });
        
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            // handleSendMessage();
        }
    };

    return (
        <form onSubmit={(e)=>{
            handleSendMessage(e);
        }}>
        <ToastContainer />
            <div style={{ 
            border: '2px solid #e0e0e0',
            display: 'flex',
         }}
         className='rounded-4 col col-md-12 col-sm-2'>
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
 
            />

            <div
                style={{
                    width: '5%',
                    height: '50px',
                    border: 'none',
                    outline: 'none',
                    backgroundColor: '#fff',
                    borderRadius: '0 5px 5px 0',
                }}
                className={`mx-3 ${isLoading ? 'd-block' : 'd-none'}`}
            >
                <FontAwesomeIcon className='my-3' icon={faSync} spin />
            </div>
            
        
            <Button
                style={{
                    width: '4%',
                    height: '50px',
                    border: 'none',
                    outline: 'none',
                    backgroundColor: '#fff',
                    borderRadius: '0 5px 5px 0',
                }}
                className={'mx-3'}
                onClick={(e)=>{
                    handleSendMessage(e);
                }}
            >
                <FontAwesomeIcon icon={faPaperPlane} />
            </Button>

            

        </div>
        </form>
    );
}
