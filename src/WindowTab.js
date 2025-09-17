import React, { useState } from 'react'
import Skeleton from 'react-loading-skeleton'

function WindowTab(props) {

    const [copied, setCopied] = useState(false);

    const copyLink = (value) => {
        const link = `http://localhost:3000/${value}`; // your dynamic link
        navigator.clipboard.writeText(link).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1000); // hide after 1.5s
        });
    };

  return (
    <div className='tab-content-main'>
        {props.skeletonLoad ? <>{Array.from({ length: 5}).map((_, index) => (
                                    <div className='display-div' key={index}>
                                <div className='img-section'>
                                    <Skeleton className='img-section' />
                                </div>
                                <div className='description-div'>
                                    <h6 className='m-0'><Skeleton className='common-skeleton' /></h6>
                                    <p className='m-0'><Skeleton className='sub-common-skeleton' /></p>
                                </div>
                            </div>
                        ))}</> : <>{props.tabType === "all" ? 
            <>{props.data.map((item, index) => 
                (
                    <div className='display-div' key={index}>
                        <div className='img-section'>
                            <img src={`../image/${item.image}`} alt="" className='img-thumbnail' />
                            {item.type === "people" && <div className={`status-point status-${item.status}`}></div>}
                        </div>
                        <div className='description-div'>
                            <h6 className='m-0'>{item.name}</h6>
                            <p className='m-0 status-text'>{item.status === "Active" ? "Active": item.status === "Offline" ? item.last_active : item.status === "Inactive" ? "Unactivated" : 
                                item.type === "file" ? item.updated : item.type === "chat" ? item.time : item.type === "list" && item.created}</p>
                        </div>
                        <div className='hover-icons'>
                            <span className="icon-wrapper" onClick={() => copyLink(item.name)}>
                                <i className="fa fa-link" aria-hidden="true"></i>
                                {copied && <span className="tooltip">
                                    <i class="fa fa-check" aria-hidden="true"></i> Link Copied!</span>}
                            </span>
                            <span style={{padding: "0 10px"}}><i className="fa fa-external-link" aria-hidden="true"></i> New tab</span>
                        </div>
                    </div>
                ))}</> : 
                props.tabType === "file" ? 
                    <>{props.data.map((item, index) => 
                        (item.type === "file" &&
                                    <div className='display-div' key={index}>
                                <div className='img-section'>
                                    <img src={`../image/${item.image}`} alt="" className='img-thumbnail' />
                                    {/* <div className='status-point'></div> */}
                                </div>
                                <div className='description-div'>
                                    <h6 className='m-0'>{item.name}</h6>
                                    <p className='m-0'>{item.updated}</p>
                                </div>
                                <div className='hover-icons'>
                                    <span className="icon-wrapper" onClick={() => copyLink(item.name)}>
                                        <i className="fa fa-link" aria-hidden="true"></i>
                                        {copied && <span className="tooltip">
                                            <i class="fa fa-check" aria-hidden="true"></i> Link Copied!</span>}
                                    </span>
                                    <span style={{padding: "0 10px"}}><i className="fa fa-external-link" aria-hidden="true"></i> New tab</span>
                                </div>
                            </div>
                        ))}</> : props.tabType === "people" ? 
                                <>{props.data.map((item, index) => 
                                    (item.type === "people" &&
                                                <div className='display-div' key={index}>
                                            <div className='img-section'>
                                                <img src={`../image/${item.image}`} alt="" className='img-thumbnail' />
                                                {/* <div className='status-point'></div> */}
                                            </div>
                                            <div className='description-div'>
                                                <h6 className='m-0'>{item.name}</h6>
                                                <p className='m-0'>{item.last_active}</p>
                                            </div>
                                            <div className='hover-icons'>
                                                <span className="icon-wrapper" onClick={() => copyLink(item.name)}>
                                                    <i className="fa fa-link" aria-hidden="true"></i>
                                                    {copied && <span className="tooltip">
                                                        <i class="fa fa-check" aria-hidden="true"></i> Link Copied!</span>}
                                                </span>
                                                <span style={{padding: "0 10px"}}><i className="fa fa-external-link" aria-hidden="true"></i> New tab</span>
                                            </div>
                                        </div>
                                    ))}</> :
                                        props.tabType === "chat" ? 
                                            <>{props.data.map((item, index) => 
                                                (item.type === "chat" &&
                                                            <div className='display-div' key={index}>
                                                        <div className='img-section'>
                                                            <img src={`../image/${item.image}`} alt="" className='img-thumbnail' />
                                                            {/* <div className='status-point'></div> */}
                                                        </div>
                                                        <div className='description-div'>
                                                            <h6 className='m-0'>{item.name}</h6>
                                                            <p className='m-0'>{item.time}</p>
                                                        </div>
                                                        <div className='hover-icons'>
                                                            <span className="icon-wrapper" onClick={() => copyLink(item.name)}>
                                                                <i className="fa fa-link" aria-hidden="true"></i>
                                                                {copied && <span className="tooltip">
                                                                    <i class="fa fa-check" aria-hidden="true"></i> Link Copied!</span>}
                                                            </span>
                                                            <span style={{padding: "0 10px"}}><i className="fa fa-external-link" aria-hidden="true"></i> New tab</span>
                                                        </div>
                                                    </div>
                                                ))}</> : props.tabType === "list" && 
                                                        <>{props.data.map((item, index) => 
                                                            (item.type === "list" &&
                                                                        <div className='display-div' key={index}>
                                                                    <div className='img-section'>
                                                                        <img src={`../image/${item.image}`} alt="" className='img-thumbnail' />
                                                                        {/* <div className='status-point'></div> */}
                                                                    </div>
                                                                    <div className='description-div'>
                                                                        <h6 className='m-0'>{item.name}</h6>
                                                                        <p className='m-0'>{item.created}</p>
                                                                    </div>
                                                                    <div className='hover-icons'>
                                                                        <span className="icon-wrapper" onClick={() => copyLink(item.name)}>
                                                                            <i className="fa fa-link" aria-hidden="true"></i>
                                                                            {copied && <span className="tooltip">
                                                                                <i class="fa fa-check" aria-hidden="true"></i> Link Copied!</span>}
                                                                        </span>
                                                                        <span style={{padding: "0 10px"}}><i className="fa fa-external-link" aria-hidden="true"></i> New tab</span>
                                                                    </div>
                                                                </div>
                                                            ))}</>}</>}
    </div>
  )
}

export default WindowTab
