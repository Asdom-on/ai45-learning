/* AI45 学习站 Python 练习 Worker（第 10 版起拆为同源独立文件，配合页面 CSP）。
   协议：主线程发 {type:'init',base} 加载 Pyodide，{type:'run',code,test} 判题；
   回 {type:'ready'} / {type:'init-error',message} / {type:'result',ok,output}。
   本文件与 index.html 同源部署；单独另存 index.html 时需把本文件放同一文件夹。 */
var pyodideRef=null;
self.onmessage=function(e){
  var d=e.data||{};
  if(d.type==='init'){
    var ALLOWED_BASES=['https://cdn.jsdelivr.net/pyodide/v0.26.4/full/','https://unpkg.com/pyodide@0.26.4/','https://fastly.jsdelivr.net/pyodide/v0.26.4/full/','https://gcore.jsdelivr.net/pyodide/v0.26.4/full/'];
    if(ALLOWED_BASES.indexOf(d.base)<0){self.postMessage({type:'init-error',message:'运行环境来源不在允许列表'});return;}
    try{
      importScripts(d.base+'pyodide.js');
      if(!self.loadPyodide)throw new Error('初始化函数缺失');
      self.loadPyodide({indexURL:d.base}).then(function(py){
        pyodideRef=py;
        self.postMessage({type:'ready'});
      },function(err){
        self.postMessage({type:'init-error',message:String(err&&err.message||err)});
      });
    }catch(err){
      self.postMessage({type:'init-error',message:String(err&&err.message||err)});
    }
  }else if(d.type==='run'){
    if(!pyodideRef){self.postMessage({type:'result',ok:false,output:'运行环境尚未就绪，请重试。'});return;}
    var buf=[],bufLen=0,bufTruncated=false;
    function pushOut(t){t=String(t);if(bufLen>=20000){bufTruncated=true;return;}
      var room=20000-bufLen;
      if(t.length>room){buf.push(t.slice(0,room));bufLen=20000;bufTruncated=true;}
      else{buf.push(t);bufLen+=t.length;}}
    pyodideRef.setStdout({batched:pushOut});
    pyodideRef.setStderr({batched:pushOut});
    /* 每次判题用全新 globals：删掉函数重跑不会靠上次残留定义判通过 */
    var freshGlobals=null;
    try{freshGlobals=pyodideRef.toPy({__name__:'__main__'});}catch(e){freshGlobals=null;}
    var runPromise=freshGlobals?pyodideRef.runPythonAsync(d.code+'\n'+d.test,{globals:freshGlobals}):pyodideRef.runPythonAsync(d.code+'\n'+d.test);
    runPromise.then(function(){
      self.postMessage({type:'result',ok:true,output:buf.join('\n')+(bufTruncated?'\n…（输出太长，已截断，只显示前 20000 字）':'')});
    },function(err){
      self.postMessage({type:'result',ok:false,output:(buf.join('\n')+(bufTruncated?'\n…（输出太长，已截断，只显示前 20000 字）':'')+'\n'+String(err)).trim()});
    }).then(function(){if(freshGlobals&&freshGlobals.destroy)freshGlobals.destroy();});
  }
};
