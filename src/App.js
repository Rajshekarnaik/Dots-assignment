import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-loading-skeleton/dist/skeleton.css';
import { useEffect, useState } from 'react';
import { Form, Nav, Spinner, Tab } from 'react-bootstrap';
import WindowTab from './WindowTab';
import useCountUp from './useCountUp';

function App() {
  const [height, setHeight] = useState(0)

  const [searchLoader, setSearchLoader] = useState(false);
  const [skeletonLoad, setSkeletonLoad] = useState(false);
  const [settingsShow, setSettingsShow] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  // #region onchange effect
  const onChangeInput = (value) => {
    setSkeletonLoad(true);
    setQuery(value);
    if(value){
      setSearchLoader(true)
    } else {
      setSearchLoader(false)
      setSettingsShow(false);
    }
  }
  // #endregion

  // Update debounced value after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // ⏱️ 500ms after user stops typing

    return () => clearTimeout(timer); // cleanup previous timeout
  }, [query]);

  // Trigger search when debouncedQuery changes
  useEffect(() => {
    if (debouncedQuery) {
      handleSearch(debouncedQuery);
    }
  }, [debouncedQuery]);

  const handleSearch = (searchText) => {
    fetch("/data.json") // JSON file inside public folder
      .then((response) => response.json())
      .then((json) => {
        let filterData = json.filter(item => item.name.toLowerCase().includes(searchText.toLowerCase()))
        console.log(filterData)
        let files = filterData.filter(item => item.type === "file")
        let people = filterData.filter(item => item.type === "people")
        let chats = filterData.filter(item => item.type === "chat")
        let lists = filterData.filter(item => item.type === "list")

        setDataCount({
          allData: filterData.length,
          fileData: files.length,
          peopleData: people.length,
          chatData: chats.length,
          listData: lists.length,
          dataArray: filterData
        })
        setSearchLoader(false)
        setSkeletonLoad(false);
      })
      .catch((error) => console.error("Error fetching data:", error));
  };

  const [dataCount, setDataCount] = useState({
    allData: 0,
    peopleData: 0,
    fileData: 0,
    chatData: 0,
    listData: 0,
    dataArray: []
  })

  const animatedAllData = useCountUp(dataCount.allData, 600);
  const animatedFileCount = useCountUp(dataCount.fileData, 600);
  const animatedPeopleData = useCountUp(dataCount.peopleData, 600);
  const animatedChatData = useCountUp(dataCount.chatData, 600);
  const animatedListData = useCountUp(dataCount.listData, 600);

  useEffect(() => {
    const window_height = window.innerHeight;
    setHeight(window_height)
  }, [])

  const clearSearch = () => {
    setQuery("");
    setSettingsShow(false);
    setDataCount({
    allData: 0,
    peopleData: 0,
    fileData: 0,
    chatData: 0,
    listData: 0,
    dataArray: []
  })
  }

  const chats = [
    "Quick Access",
    "Work"
  ];

  const showSettings = () => {
    setSettingsShow(!settingsShow)
  }

  const [tabs, setTabs] = useState([
    {name: "People", status: true},
    {name: "Files", status: true},
    {name: "Chats", status: false},
    {name: "Lists", status: false}
  ])

  const setActive = (name) => {
    setTabs((prev) =>
      prev.map((tab) =>
        tab.name === name
          ? { ...tab, status: !tab.status } // toggle this one
          : tab
      )
    );
  };
  
  return (
    <div className="App" style={{height: height}}>
      {/* <Form.Control type='text' className='txt-search' placeholder='search'></Form.Control> */}
      <div className='txt-search-grp'>
        <div className="input-group">
          <span className="input-group-text txt-icon">{!searchLoader ? <i className='fa fa-search'></i>:
          <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner> }</span>
          <Form.Control type='text' className='txt-search' placeholder='Searching is easier'
          value={query.charAt(0).toUpperCase() + query.slice(1)}
          onChange={(e) => onChangeInput(e.target.value)}></Form.Control>
          {query.length !== 0 ? 
          <span className="input-group-text txt-icon-clear" onClick={clearSearch}>Clear</span>
          :
          <span className="input-group-text txt-icon-clear" onClick={clearSearch}>
              <div className="chat-labels">
                {chats.map((chat, index) => (
                  <div
                    key={index}
                    className="chat-label"
                    style={{ top: `${-14 + (index * 4)}px`, zIndex: chats.length - index }}
                  >
                    {chat.charAt(0)}
                  </div>
                ))}
              </div>
              <span className='link-access'>Quick Access</span>
          </span>
        }
        </div>
        <div className={query.length === 0 ? 'search-window' : 'window-extend'}>
          <Tab.Container  defaultActiveKey="all">
          {/* Header Section */}
          <Nav variant="tabs" className="tab-div">
            <Nav.Item>
              <Nav.Link className='tab-nav-item' eventKey="all">All <span className='count-badge'>{animatedAllData}</span></Nav.Link>
            </Nav.Item>
            {tabs[0].status && <Nav.Item>
              <Nav.Link className='tab-nav-item' eventKey="file"><i className="fa fa-file" aria-hidden="true"></i> Files <span className='count-badge'>{animatedFileCount}</span></Nav.Link>
            </Nav.Item>}
            {tabs[1].status && <Nav.Item>
              <Nav.Link className='tab-nav-item' eventKey="people"><i className="fa fa-user" aria-hidden="true"></i> People <span className='count-badge'>{animatedPeopleData}</span></Nav.Link>
            </Nav.Item>}
            {tabs[2].status && <Nav.Item>
              <Nav.Link className='tab-nav-item' eventKey="chat">Chat <span className='count-badge'>{animatedChatData}</span></Nav.Link>
            </Nav.Item>}
            {tabs[3].status && <Nav.Item>
              <Nav.Link className='tab-nav-item' eventKey="lists">Lists <span className='count-badge'>{animatedListData}</span></Nav.Link>
            </Nav.Item>}
            <div className='d-flex setting-tab' onClick={showSettings}><i className="fa fa-gear" aria-hidden="true"></i></div>
            <div className='settings-window' style={{display: settingsShow ? 'block' : 'none'}}>
              {tabs.map((item, index) => (
                <div className='toggle-div' key={index}>
                  <label>{item.name}</label>
                  <button
                      type="button"
                      className={`btn-toggle ${item.status ? "active" : ""}`}
                      onClick={() => setActive(item.name)} >
                      <div className="handle"></div>
                  </button>
                </div>))}
            </div>
          </Nav>

          {/* Content Section */}
          <Tab.Content>
            <Tab.Pane eventKey="all">
              <WindowTab data={dataCount.dataArray} tabType="all" skeletonLoad={skeletonLoad} />
            </Tab.Pane>
            <Tab.Pane eventKey="file">
              <WindowTab data={dataCount.dataArray} tabType="file" skeletonLoad={skeletonLoad} />
            </Tab.Pane>
            <Tab.Pane eventKey="people">
              <WindowTab data={dataCount.dataArray} tabType="people" skeletonLoad={skeletonLoad} />
            </Tab.Pane>
            <Tab.Pane eventKey="chat">
              <WindowTab data={dataCount.dataArray} tabType="chat" skeletonLoad={skeletonLoad} />
            </Tab.Pane>
            <Tab.Pane eventKey="lists">
              <WindowTab data={dataCount.dataArray} tabType="list" skeletonLoad={skeletonLoad} />
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
          
        </div>
      </div>
    </div>
  );
}

export default App;
