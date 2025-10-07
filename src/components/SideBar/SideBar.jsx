import { useState } from 'react';
import { unstable_Activity, Activity as ActivityStable} from 'react';
let Activity = ActivityStable ?? unstable_Activity;

import Side from './Side.jsx';

export default function Sidebar() {
  const [isShowingSidebar, setIsShowingSidebar] = useState(true);

  return (
    <div className='flex'>
      <Activity mode={isShowingSidebar ? 'visible' : 'hidden'}>
        <Side/>
      </Activity>
      {/* <div>
      {isShowingSidebar && <Side/>}
      </div> */}

      <div>
        <main>
        <button onClick={() => setIsShowingSidebar(!isShowingSidebar)}>
          Toggle sidebar
        </button>
        <h1>Main content</h1>
      </main>
      </div>
    </div>
  );
}
