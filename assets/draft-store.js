/* IndexedDB accommodates the original high-resolution portrait in the content backup. */
window.DraftStore=(()=>{
  let database;
  function open(){if(database)return database;database=new Promise((resolve,reject)=>{
    if(!window.indexedDB){reject(Error('IndexedDB is unavailable'));return;}
    const request=indexedDB.open('qingxu-huang-homepage',1);
    request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('drafts'))request.result.createObjectStore('drafts');};
    request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();database=null;};resolve(db);};
    request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error('Draft database is busy'));
  }).catch(error=>{database=null;throw error;});return database;}
  async function get(key){try{const db=await open();const value=await new Promise((resolve,reject)=>{const request=db.transaction('drafts','readonly').objectStore('drafts').get(key);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});if(value)return value;}catch{}
    try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}
  }
  async function set(key,value){try{const db=await open();await new Promise((resolve,reject)=>{const tx=db.transaction('drafts','readwrite');tx.objectStore('drafts').put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Draft write aborted'));});try{localStorage.removeItem(key);}catch{}return;}catch{}
    localStorage.setItem(key,JSON.stringify(value));
  }
  return {get,set};
})();
