import React from 'react';

function Page() {
    return (
        <div className='bg-blue-100 overflow-scroll'>
           <iframe 
               src="https://docs.google.com/forms/d/e/1FAIpQLSc8fXM7MtrN_R6Ix68JIwVdFawGU8OFW5AUCbdPbvUMMjPArg/viewform?embedded=true" 
               width="100%" 
               height="2000" 
               frameBorder="0" 
               marginHeight="0" 
               marginWidth="0" 
               scrolling="no"
               style={{ overflow: 'hidden'}}>
               Loading…
           </iframe>
        </div>
    );
}

export default Page;
