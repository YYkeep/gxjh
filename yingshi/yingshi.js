const csdown = {
    d: [],
    d_: [],
    author: '流苏',
    version: '20250815',

    SITES: [
        {key: 'sd', name: '闪电优汐'},
        {key: 'hj', name: '欢卷'},
        {key: 'qw', name: '七味'},
        {key: 'kz', name: '库库光影'},
        {key: 'yszzq', name: '影视站长圈'},
        {key: 'lz', name: '量子资源'},
        {key: 'ngua', name: '南瓜影视'}
    ],
    mod: function(site) {
        if (site === 'hj') { return this.Hj; }
        if (site === 'qw') { return this.Qw; }
        if (site === 'yszzq') { return this.Yszzq; }
        if (site === 'kz') { return this.Kzzy; }
        if (site === 'lz') { return this.Lz; }
        if (site === 'ngua') { return this.Ngua; }
        return this.Sd;
    },
    histKey: function(site) {
        var m = {sd: 'sd_shist', hj: 'hj_shist', qw: 'qw_shist', yszzq: 'yszzq_shist', kz: 'kz_shist', lz: 'lz_shist', ngua: 'ngua_shist'};
        return m[site] || 'sd_shist';
    },
    searchNote: function(site) {
        if (site === 'hj') { return '在欢卷里搜片名，结果是网盘资源索引，没有在线播放'; }
        if (site === 'qw') { return '在七味里搜片名，详情里播放列表直接点播，磁力/网盘是资源索引'; }
        if (site === 'yszzq') { return '在影视站长圈里搜片名，结果直接点播'; }
        if (site === 'kz') { return '在库库光影里搜片名，结果是网盘和磁力资源索引，没有在线播放'; }
        if (site === 'lz') { return '在量子资源里搜片名，结果直接点播'; }
        if (site === 'ngua') { return '在南瓜影视里搜片名，结果直接点播'; }
        return '在闪电优汐里搜片名，结果是网盘资源索引，没有在线播放';
    },
    home: function() {
        var d = [];
        if (!getItem('up' + this.version, '')) {
            this.update();
            setItem('up' + this.version, '1');
        }
        var _ra = '';
        try { _ra = (typeof MY_RULE !== 'undefined' && MY_RULE) ? MY_RULE.author : ''; } catch (e) { _ra = ''; }
        if (_ra == this.author || !_ra || MY_NAME == '嗅觉浏览器') {
            d.push({
                title: "搜索 ",
                url: $.toString(() => {
                    putMyVar('keyword', input);
                    return 'hiker://empty?page=fypage@rule=js:$.require("csdown").search()';
                }),
                desc: "请输入搜索关键词",
                col_type: "input",
                extra: {
                    onChange: $.toString(() => {
                        putMyVar('keyword', input);
                    }),
                    defaultValue: getMyVar('keyword', ''),
                    pageTitle: "搜索"
                }
            });
            var longclick = [{
                title: '更新日志',
                js: $.toString(() => {
                    $.require("csdown").update();
                })
            }];
            d.push({
                title: '闪电优汐',
                img: 'http://sd.sduc.site/upload/dycms/20241205-1/4e82f163deedcf520964088de25001af.png',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("sd")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '欢卷',
                img: 'https://www.huanjuanwp.shop/mxtheme/images/favicon.png',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("hj")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '七味',
                img: 'https://www.qwmkv.com/static/images/favicon.ico',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("qw")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '库库光影',
                img: 'https://m.kzzy.fun/uploads/image/20260602/4f6f8bb45f075c629bd2bdd4bc45c49a.png',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("kz")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '影视站长圈',
                img: 'https://www.yszzq.com/favicon.ico',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("yszzq")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '量子资源',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("lz")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({
                title: '南瓜影视',
                img: 'https://nangua1.tv/favicon-192.png',
                url: 'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").station("ngua")',
                col_type: 'icon_4_card',
                extra: {longClick: longclick}
            });
            d.push({title: '‘‘’’<small><font color=#999999>点站卡进入该站看内容；网盘站出资源链接，点进去拿链接自己转存；直链站直接点播</font></small>', col_type: 'text_1', url: 'javascript:;', extra: {lineVisible: false}});
        } else {
            d.push({title: '请勿修改作者名', url: 'hiker://empty', col_type: 'text_center_1'});
        }
        setResult(d);
    },
    station: function(key) {
        if (key === 'hj') { return this.Hj.home(); }
        if (key === 'qw') { return this.Qw.home(); }
        if (key === 'yszzq') {
            var v = 'home';
            try { v = String(this.Yszzq.g('ysz_view', 'home')) || 'home'; } catch (e) {}
            if (v === 'fav') { return this.Yszzq.fav(); }
            return this.Yszzq.main();
        }
        if (key === 'kz') { return this.Kzzy.home(); }
        if (key === 'lz') { return this.Lz.home(); }
        if (key === 'ngua') { return this.Ngua.home(); }
        return this.Sd.home();
    },
    detail: function(key) {
        if (key === 'hj') { return this.Hj.detail(); }
        if (key === 'qw') { return this.Qw.detail(); }
        if (key === 'yszzq') { return this.Yszzq.er(); }
        if (key === 'kz') { return this.Kzzy.detail(); }
        if (key === 'lz') { return this.Lz.detail(); }
        if (key === 'ngua') { return this.Ngua.detail(); }
        return this.Sd.detail();
    },
    autoDetail: function() {
        var k = this.qs('site') || 'sd';
        return this.detail(k);
    },
    resPage: function(key) {
        if (key === 'hj') { return this.Hj.resPage(); }
        if (key === 'kz') { return this.Kzzy.resPage(); }
        if (key === 'sd') { return this.Sd.resPage(); }
        try { setResult([{title: '这个站没有资源页，影片直接点播', col_type: 'text_center_1', url: 'javascript:;'}]); } catch (e) {}
        return [];
    },
    qs: function(n) {
        var u = String(typeof MY_URL !== 'undefined' ? MY_URL : '');
        var m = u.match(new RegExp('[?&#]' + n + '=([^&@#]*)'));
        if (m) { try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; } }
        return '';
    },
    sitePills: function(d, site) {
        var S = this.Sd;
        for (var i = 0; i < this.SITES.length; i++) {
            var k = this.SITES[i].key, nm = this.SITES[i].name;
            d.push(S.pill(nm, site === k, site === k ? 'hiker://empty' : $('#noLoading#').lazyRule(function(kk) { try { putMyVar('ys_ssite', kk); } catch (e) {} refreshPage(false); return 'hiker://empty'; }, k)));
        }
    },
    search: function() {
        var d = [];
        try {
            var kw = this.qs('kw') || '';
            try { if (!kw) { kw = getMyVar('keyword', '') || ''; } } catch (e) {}
            var site = 'sd';
            try { site = getMyVar('ys_ssite', 'sd') || 'sd'; } catch (e) {}
            try { setPageTitle('搜索'); } catch (e) {}
            this.sitePills(d, site);
            if (!kw) {
                d.push({title: '输入片名搜索', col_type: 'text_center_1', url: 'javascript:;'});
            } else {
                var M = this.mod(site);
                var page = 1;
                try { page = parseInt(MY_PAGE, 10) || 1; } catch (e) {}
                var res = M.searchFor(kw, page);
                if (res.blocked) {
                    if (res.blocked === 'sys') {
                        var webUrl = (site === 'hj') ? (M.HOST + '/index.php/vod/search/wd/' + encodeURIComponent(kw) + '.html') : (M.HOST + '/index.php/vod/search.html?wd=' + encodeURIComponent(kw));
                        d.push({title: '搜索被站方提示拦住了，点这里用浏览器打开', col_type: 'text_1', url: 'web://' + webUrl});
                    } else if (res.blocked === 'verify' && res.verifyUrl) {
                        d.push({title: '搜索要过站方验证，规则解不开验证码，点这里用浏览器打开搜索页', col_type: 'text_1', url: 'web://' + res.verifyUrl});
                    } else if (res.blocked === 'verify' && site === 'kz') {
                        d.push({title: '搜索被站方验证拦住了，点这里用浏览器打开', col_type: 'text_1', url: 'web://' + M.host() + '/father/search?q=' + encodeURIComponent(kw)});
                    } else {
                        d.push({title: '搜不到，换个词试试', col_type: 'text_center_1', url: 'javascript:;'});
                    }
                } else {
                    if (res.counts) {
                        var c = res.counts;
                        d.push({title: '影视 ' + c.mv + ' · 种子 ' + c.seed + ' · 网盘 ' + c.pan + (res.items.length < c.mv ? '（本页显示 ' + res.items.length + ' 条）' : ''), col_type: 'text_1', url: 'javascript:;'});
                    }
                    if (!res.items.length) {
                        d.push({title: page === 1 ? '没搜到，换个词试试' : '没有更多了', col_type: 'text_center_1', url: 'javascript:;'});
                    } else {
                        M.wall(d, res.items, 'search');
                    }
                    var isLast = false;
                    if (res.pages && res.pages > 0) { isLast = (page >= res.pages); }
                    else if (typeof res.hasNext !== 'undefined') { isLast = !res.hasNext; }
                    else { isLast = (res.items.length === 0); }
                    if (isLast) { d.push(M.footer()); }
                }
            }
            try { setResult(d); } catch (e) {}
            return d;
        } catch (e) {
            try { setResult([{title: '出错了：' + e.message, col_type: 'text_center_1', url: 'javascript:;'}]); } catch (e2) {}
            return [];
        }
    },
    soPage: function() {
        var d = [];
        try {
            try { setPageTitle('搜索'); } catch (e) {}
            var site = 'sd';
            try { site = getMyVar('ys_ssite', 'sd') || 'sd'; } catch (e) {}
            this.sitePills(d, site);
            var M = this.mod(site);
            var histKey = this.histKey(site);
            d.push({title: '搜索', desc: '片名', col_type: 'input', url: $.toString(function() { return $.require('csdown').onSearch(input); }), extra: {id: 'ys_input', defaultValue: '', titleVisible: false}});
            var hist = M.store(histKey);
            if (hist.length) {
                d.push(this.Sd.pill('最近搜过', false, 'hiker://empty', 'label'));
                for (var i = 0; i < hist.length; i++) {
                    d.push({title: hist[i], col_type: 'flex_button', url: $('#noLoading#').lazyRule(function(kw) { return $.require('csdown').onSearch(kw); }, hist[i])});
                }
                d.push({title: '清除', col_type: 'flex_button', url: $('#noLoading#').lazyRule(function() { try { setItem('sd_shist', '[]'); setItem('hj_shist', '[]'); setItem('qw_shist', '[]'); setItem('yszzq_shist', '[]'); setItem('kz_shist', '[]'); setItem('lz_shist', '[]'); setItem('ngua_shist', '[]'); } catch (e) {} try { putMyVar('yszzq_shist', '[]'); } catch (e) {} refreshPage(false); return 'hiker://empty'; })});
            }
            var sname = site;
            for (var j = 0; j < this.SITES.length; j++) { if (this.SITES[j].key === site) { sname = this.SITES[j].name; } }
            d.push({title: this.searchNote(site), col_type: 'text_center_1', url: 'javascript:;'});
            try { setResult(d); } catch (e) {}
            return d;
        } catch (e) {
            try { setResult([{title: '出错了：' + e.message, col_type: 'text_center_1', url: 'javascript:;'}]); } catch (e2) {}
            return [];
        }
    },
    onSearch: function(kw) {
        kw = this.Sd.clean(kw || '');
        if (!kw) { return 'hiker://empty'; }
        var site = 'sd';
        try { site = getMyVar('ys_ssite', 'sd') || 'sd'; } catch (e) {}
        var M = this.mod(site);
        var histKey = this.histKey(site);
        var h = M.store(histKey);
        var out = [kw];
        for (var i = 0; i < h.length && out.length < 10; i++) { if (h[i] !== kw) { out.push(h[i]); } }
        M.saveStore(histKey, out);
        return 'hiker://empty?page=fypage&kw=' + encodeURIComponent(kw) + '#noHistory#@rule=js:$.require("csdown").search()';
    },
    update: function() {
        // [修复] 原版此处远程加载弹窗模块显示更新日志；
        // 改为本地静态展示，不再联网加载远程代码。下为引擎自带的更新记录原文。
        var records = [{
            title: "2026/12/01（v4.1）",
            records: [
                "““修复””：站长圈搜索改回单站，聚合搜前 20 站太慢",
                "““修复””：七味分类解析修复",
                "““修复””：七味搜索加验证页识别",
                "““更新””：托管版加载器改成实时更新，每次打开都拉远程",
            ]
        }, {
            title: "2026/12/01（v4）",
            records: [
                "““更新””：七味进合集，排第 3 个；共 7 个站",
                "““更新””：托管版引擎放 GitHub，手机直接拉取",
                "““更新””：搜索页站切换 7 个站",
            ]
        }, {
            title: "说明",
            records: [
                "““说明””：本规则为修复版，引擎已嵌进规则（嵌进版）或放 GitHub（托管版）",
                "““说明””：站长圈搜一次只搜当前一个站，换站再搜",
            ]
        }];
        var text = records.map(function(g) {
            return '【' + g.title + '】\n' + g.records.join('\n');
        }).join('\n\n');
        confirm({
            title: '更新日志',
            content: text,
            confirm: function() {},
            cancel: function() {}
        });
    },
    Sd: {
NAME:'Sd',
ACC:'#6C5CE7',ACC2:'#00B8D9',
HOST:'http://sd.sduc.site',
// No verify gate on this site (verified 2026-12-01: every page is a
// plain 200, no gate page anywhere) — so there is no gate-solving
// code or host failover in this engine at all. sdGet only distinguishes
// "empty" (fetch failed) from "sys" (the MacCMS system-prompt page
// "您没有权限访问此数据，请升级会员", 1,070 bytes — what dead type
// ids like 5-11 / 115 return). No backup domain is configured: the
// candidate backup domain was unreachable from this machine (empty
// replies on http/https) and its content could not be verified —
// see GOAL.md for the full note.
BLOCK:/伦理|三级|强奸|乱伦|偷拍|自拍|无码|有码|福利|擦边|里番|有声/,
isBlocked:function(s){return this.BLOCK.test(String(s||''));},
CATS:[
{id:'new',n:'最新'},
{id:'1',n:'闪电电影',subs:[{id:'12',n:'动作片'},{id:'102',n:'喜剧片'},{id:'103',n:'爱情片'},{id:'104',n:'科幻片'},{id:'105',n:'剧情片'},{id:'106',n:'悬疑片'},{id:'107',n:'惊悚片'},{id:'108',n:'恐怖片'},{id:'109',n:'犯罪片'},{id:'110',n:'武侠片'},{id:'111',n:'冒险片'},{id:'112',n:'奇幻片'},{id:'113',n:'战争片'},{id:'114',n:'纪录片'}]},
{id:'2',n:'闪电剧集',subs:[{id:'201',n:'国产剧'},{id:'202',n:'港台剧'},{id:'203',n:'欧美剧'},{id:'204',n:'日韩剧'},{id:'205',n:'海外剧'}]},
{id:'3',n:'综艺',subs:[{id:'301',n:'大陆综艺'},{id:'302',n:'港台综艺'},{id:'303',n:'欧美综艺'},{id:'304',n:'日韩综艺'}]},
{id:'4',n:'动漫',subs:[{id:'401',n:'动画片'},{id:'402',n:'国产动漫'},{id:'403',n:'日韩动漫'},{id:'404',n:'欧美动漫'},{id:'405',n:'港台动漫'},{id:'406',n:'海外动漫'}]},
{id:'30',n:'短剧'},
],
FILTER_GROUPS:[{g:'area',n:'地区'},{g:'year',n:'年份'},{g:'letter',n:'首字母'}],
qs:function(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}return '';},
esc:function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');},
clean:function(s){
  s=String(s==null?'':s).replace(/<[^>]+>/g,' ');
  s=s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\\u0026/g,'&');
  s=s.replace(/&ldquo;/g,'\u201c').replace(/&rdquo;/g,'\u201d').replace(/&lsquo;/g,'\u2018').replace(/&rsquo;/g,'\u2019');
  s=s.replace(/&hellip;/g,'\u2026').replace(/&mdash;/g,'\u2014').replace(/&middot;/g,'\u00b7').replace(/&#39;/g,"'").replace(/&quot;/g,'"');
  return s.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
},
getVar:function(k,d){var s='';try{s=getMyVar(k,d)||'';}catch(e){}return s;},
store:function(k){var s='';try{s=getItem(k,'');}catch(e){}if(!s){return [];}try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(e){return [];}},
saveStore:function(k,a){try{setItem(k,JSON.stringify(a));}catch(e){}},
tip:function(msg){return [{title:msg,col_type:'text_center_1',url:'javascript:;'}];},
footer:function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'javascript:;'};},
// v5 small type — copied verbatim from the decrypted LZPro engine
// (workspace/your_files/量子资源-LZPro-解密-可读版.js, functions
// pill / pillSm / pushFilters total line). <font size="2"> does
// NOTHING on the phone (pill/total text same size, no literal tag
// shown): HTML font size 2 is ~ the app's default pill size. LZPro's
// real mechanism is <font size="1"> (the smallest HTML size) STACKED
// with nested <small> tags (each ~0.8x): category pills get size="1"
// + 2 <small>, sub-filter pills get size="1" + 3 <small>. The
// prefixes matter too: category pills use ““”” (U+201C U+201C U+201D
// U+201D), sub pills use ‘’‘’ (U+2018 U+2018 U+2019 U+2019). Do NOT
// "simplify" this back to size="2".
pill:function(t,active,url,kind){
  if(kind==='label'){return {title:t,col_type:'text_1',url:'javascript:;'};}
  if(kind==='sub'){return this.pillSm(t,active,url);}
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC:'#F2F3F5';
  return {title:'““””<b><font color="'+color+'"><font size="1"><small><small>'+this.esc(t)+'</small></small></font></font></b>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
pillSm:function(t,active,url){
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC2:'#F2F3F5';
  return {title:'‘‘’’<font color="'+color+'"><font size="1"><small><small><small>'+this.esc(t)+'</small></small></small></font></font>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
// Row-end '>' pill (quantum style): gray chip, marks a horizontal
// scroll row that continues off-screen (cf. 南瓜 kMoreBtn). Same
// small construction as the pills in its row.
more:function(){
  return {title:'‘‘’’<font color="#555555"><font size="1"><small><small><small>&gt;</small></small></small></font></font>',col_type:'scroll_button',url:'hiker://empty',extra:{backgroundColor:'#EDEDED'}};
},
parentOf:function(subId){
  for(var i=0;i<this.CATS.length;i++){
    var c=this.CATS[i];
    if(c.subs){for(var j=0;j<c.subs.length;j++){if(c.subs[j].id===String(subId)){return c.id;}}}
  }
  return '';
},
subsOf:function(catId){
  for(var i=0;i<this.CATS.length;i++){
    if(this.CATS[i].id===String(catId)){return this.CATS[i].subs||null;}
  }
  return null;
},
canFilter:function(v){
  if(v==='1'||v==='2'||v==='3'||v==='4'||v==='30'){return true;}
  return !!this.parentOf(v);
},
setCat:function(v){return $('#noLoading#').lazyRule(function(vv){return $.require('csdown').Sd.toggleCat(vv);},v);},
// Category tap = expand/collapse the filter panel (kzzy v3 pattern;
// the '▲ 收起筛选' row was removed in kzzy v6 — tapping the active
// cat again is the only way to collapse). Tapping a parent or a sub
// pill expands that show id's area/year/letter rows; other pages
// (最新/追剧/看过/搜索) never show filters.
toggleCat:function(v){
  var cur=this.getVar('sd_cat','')||'new';
  var open=this.getVar('sd_fopen','');
  if(this.canFilter(v)&&cur===v&&open===v){
    try{putMyVar('sd_fopen','');}catch(e){}
  }else{
    try{putMyVar('sd_cat',v);}catch(e){}
    try{putMyVar('sd_fopen',this.canFilter(v)?v:'');}catch(e){}
  }
  refreshPage(false);return 'hiker://empty';
},
setSub:function(v){return $('#noLoading#').lazyRule(function(vv){return $.require('csdown').Sd.toggleCat(vv);},v);},
setFilter:function(group,val){
  return $('#noLoading#').lazyRule(function(g,v){
    var cat='';try{cat=getMyVar('sd_cat','')||'new';}catch(e){}
    var all={};try{all=JSON.parse(getMyVar('sd_f','')||'{}');}catch(e){all={};}
    if(!all[cat]){all[cat]={area:'',year:'',letter:''};}
    all[cat][g]=v;
    try{putMyVar('sd_f',JSON.stringify(all));}catch(e){}
    refreshPage(false);return 'hiker://empty';
  },group,val);
},
getFilters:function(cat){
  var f={area:'',year:'',letter:''};
  try{
    var all=JSON.parse(this.getVar('sd_f','')||'{}');
    if(all&&all[cat]){for(var k in f){if(typeof all[cat][k]==='string'){f[k]=all[cat][k];}}}
  }catch(e){}
  return f;
},
filterSig:function(cat,f){return cat+'|'+(f.area||'')+'|'+(f.year||'')+'|'+(f.letter||'');},
hash:function(s){var h=5381,i,c;for(i=0;i<String(s).length;i++){c=String(s).charCodeAt(i);h=((h<<5)+h+c)|0;}return 'h'+(h>>>0).toString(16);},
// Plain fetch: no gate on this site. Sets this._blocked ('sys' |
// 'empty' | '') so callers can show the right message instead of
// "没有片子". 'sys' = the MacCMS system-prompt page ("您没有权限访问
// 此数据，请升级会员") — what dead type ids return; a show URL should
// never hit it, but a stale stored filter could.
sdGet:function(path){
  this._blocked='';
  var t='';
  try{t=fetch(this.HOST+path);}catch(e){t='';}
  if(!t){this._blocked='empty';return '';}
  if(t.indexOf('没有权限访问此数据')>=0){this._blocked='sys';return '';}
  return t;
},
// List-page card parser. Home and list cards share the shape:
// <div class="module-item"> -> pic link a[title=片名] + img.lazy
// [data-src] + caption (year, video-class type, region) + title link
// + actor links. The list variant adds module-item-titlebox +
// module-item-text (HD中字/正片/已完结 — quality words, NOT episode
// status: the wall deliberately shows only title + 年份·类型·地区).
// Home has 176 cards with repeats across sections (80 unique), so
// dedupe by id and keep first-occurrence order (latest first).
// BLOCK-filtered titles/types are dropped here, never shown.
parseCards:function(html){
  var items=[],seen={},parts=String(html||'').split('<div class="module-item">');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    var im=c.match(/href="\/index\.php\/vod\/detail\/id\/(\d+)\.html"/);
    if(!im){continue;}
    var id=im[1];
    if(seen[id]){continue;}
    var title='';
    var tm=c.match(/class="module-item-title"[^>]*>([^<]*)<\/a>/);
    if(tm){title=this.clean(tm[1]);}
    if(!title){
      var tm2=c.match(/<a[^>]*href="\/index\.php\/vod\/detail\/id\/\d+\.html"[^>]*title="([^"]*)"/);
      if(tm2){title=this.clean(tm2[1]);}
    }
    title=title.replace(/^立刻播放/,'');
    if(!title){continue;}
    var pic='';
    var pm=c.match(/data-src="([^"]+)"/);
    if(pm){pic=pm[1];}
    if(!pic){
      var pm2=c.match(/<img[^>]*src="([^"]+)"/);
      if(pm2&&pm2[1].indexOf('loading.png')<0){pic=pm2[1];}
    }
    var note='',cls='';
    var cm=c.match(/<div class="module-item-caption">([\s\S]{0,400}?)<\/div>/);
    if(cm){
      var spans=cm[1].match(/<span[^>]*>([^<]*)<\/span>/g)||[];
      var bits=[];
      for(var s=0;s<spans.length;s++){var b=this.clean(spans[s].replace(/<[^>]+>/g,''));if(b){bits.push(b);}}
      note=bits.join(' · ');
      var cm2=cm[1].match(/video-class">([^<]*)</);
      if(cm2){cls=this.clean(cm2[1]);}
    }
    if(this.isBlocked(title)||this.isBlocked(cls)){continue;}
    seen[id]=1;
    items.push({id:id,title:title,pic:pic,note:note});
  }
  return items;
},
// Homepage hero slides: <a class="dymr banner" href="...detail...">,
// background poster in the style attr, p.name title + p.info status.
// Only a status pattern becomes a badge (status:''); "HD" is not a
// status and gets no badge. Fixture: 第24集完结 / 正片 / 第29集完结 /
// 已完结 get badges, HD does not.
parseSlides:function(html){
  var out=[],seen={},m;
  var rx=/<a class="dymr banner" href="\/index\.php\/vod\/detail\/id\/(\d+)\.html"[^>]*style="background:\s*url\(([^)]+)\)[^>]*>([\s\S]{0,800}?)<\/a>/g;
  while((m=rx.exec(html))!==null){
    var id=m[1],pic=m[2],body=m[3];
    if(seen[id]){continue;}
    var tm=body.match(/<p class="name">([^<]*)<\/p>/);
    if(!tm||!this.clean(tm[1])){continue;}
    var title=this.clean(tm[1]);
    if(this.isBlocked(title)){continue;}
    var info='';
    var im2=body.match(/<p class="info">([^<]*)<\/p>/);
    if(im2){info=this.clean(im2[1]);}
    var status='';
    var sm=info.match(/全\d+集|第\d+(?:-\d+)?集完结|第\d+(?:-\d+)?集|更新至\d+集|正片|已完结|完结/);
    if(sm){status=sm[0];}
    seen[id]=1;
    out.push({id:id,title:title,pic:pic,note:'',status:status});
  }
  return out;
},
// Banner slides: hero slides first (they carry real status badges),
// then wall cards to fill up to 8, deduped. Grid cards have no
// status, so their badge is '' (no badge drawn).
bannerSlides:function(res){
  var slides=[];
  if(res.slides){
    for(var i=0;i<res.slides.length&&slides.length<8;i++){slides.push(res.slides[i]);}
  }
  for(var j=0;j<res.items.length&&slides.length<8;j++){
    var it=res.items[j],dup=false;
    for(var k=0;k<slides.length;k++){if(slides[k].id===it.id){dup=true;break;}}
    if(!dup){slides.push({id:it.id,title:it.title,pic:it.pic,note:it.note||'',status:''});}
  }
  return slides;
},
// Pager: <div id="page"> with a 尾页 link whose href carries the
// total page number — /page/N.html for plain lists, /page/N/year/...
// .html for year-filtered lists, so the number is read out of the
// href, not assumed to sit right before ".html". No pager div at all
// = a single page (letter=A has 18 cards, no pager). hasNext = a
// 下一页 link exists.
parsePager:function(html){
  var pages=1,hasNext=false;
  if(String(html||'').indexOf('id="page"')<0){return {pages:1,hasNext:false};}
  var pm=String(html).match(/href="([^"]+)" class="page-number page-next" title="尾页"/);
  if(pm){
    var nm=pm[1].match(/\/page\/(\d+)/);
    if(nm){pages=parseInt(nm[1],10)||1;}
  }
  if(/title="下一页"/.test(html)){hasNext=true;}
  return {pages:pages,hasNext:hasNext};
},
// Parse the list page's own filter panel (library-box rows). Rows are
// recognised by their link SHAPE, not by position (短剧 has no sub
// row, so positions shift): sub row starts with 全部类型, area row
// with 全部地区 + /show/area/{area}/id/ links, year row with 全部时间
// + /year/ links, letter row with 字母查找 + /letter/ links. The
// sort row (by/time|hits|score) matches none of these and is ignored
// (v1 does not offer sorting). Sub id 115 and any BLOCK name are
// dropped here, so they can never be tapped into.
parseFilters:function(html){
  var out={sub:[],area:[],year:[],letter:[]};
  var boxes=String(html||'').split('<div class="library-box');
  for(var bi=1;bi<boxes.length;bi++){
    var box=boxes[bi];
    if(box.length>12000){box=box.slice(0,12000);}
    var links=[],lm;
    var lrx=/<a[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g;
    while((lm=lrx.exec(box))!==null){links.push({href:lm[1],n:this.clean(lm[2])});}
    if(!links.length){continue;}
    var first=links[0].n;
    if(first==='全部类型'){
      var opts=[];
      for(var i=0;i<links.length;i++){
        var idm=links[i].href.match(/\/vod\/show\/id\/(\d+)\.html/);
        if(!idm){continue;}
        var sid=idm[1];
        if(sid==='115'){continue;}
        if(this.isBlocked(links[i].n)){continue;}
        opts.push({v:(i===0?'':sid),n:links[i].n});
      }
      if(opts.length){out.sub=opts;}
    }else if(first==='全部地区'){
      var opts2=[];
      for(var j=0;j<links.length;j++){
        var am=links[j].href.match(/\/vod\/show\/area\/([^\/]+)\/id\/\d+\.html/);
        if(am){
          var av='';try{av=decodeURIComponent(am[1]);}catch(e){av=am[1];}
          opts2.push({v:av,n:links[j].n});
        }else if(j===0){opts2.push({v:'',n:links[j].n});}
      }
      if(opts2.length){out.area=opts2;}
    }else if(first==='全部时间'){
      var opts3=[];
      for(var k=0;k<links.length;k++){
        var ym=links[k].href.match(/\/year\/(\d+)\.html/);
        if(ym){opts3.push({v:ym[1],n:links[k].n});}
        else if(k===0){opts3.push({v:'',n:links[k].n});}
      }
      if(opts3.length){out.year=opts3;}
    }else if(first==='字母查找'){
      var opts4=[];
      for(var q=0;q<links.length;q++){
        var lm2=links[q].href.match(/\/letter\/([A-Za-z0-9-]+)\.html/);
        if(lm2){opts4.push({v:lm2[1],n:links[q].n});}
        else if(q===0){opts4.push({v:'',n:links[q].n});}
      }
      if(opts4.length){out.letter=opts4;}
    }
  }
  return out;
},
// Combined-filter URL, all forms verified live 200 with changed
// content 2026-12-01: area goes BEFORE id, page right AFTER id,
// year after page, letter last:
//   /vod/show/area/{a}/id/{id}[/page/{N}][/year/{y}][/letter/{L}].html
//   /vod/show/id/{id}[/page/{N}][/year/{y}][/letter/{L}].html
buildShowPath:function(id,page,flt){
  var p='/index.php/vod/show/';
  if(flt&&flt.area){p+='area/'+encodeURIComponent(flt.area)+'/';}
  p+='id/'+id;
  if(page&&page>1){p+='/page/'+page;}
  if(flt&&flt.year){p+='/year/'+flt.year;}
  if(flt&&flt.letter){p+='/letter/'+flt.letter;}
  return p+'.html';
},
listFor:function(catId,page,flt){
  if(catId==='new'){
    var html=this.sdGet('/');
    if(!html){return {blocked:this._blocked||'empty',items:[],total:0,limit:72};}
    var items=this.parseCards(html);
    var shown=items.slice(0,72);
    return {items:shown,total:shown.length,limit:72,pages:1,slides:this.parseSlides(html)};
  }
  if(!flt){flt=this.getFilters(catId);}
  var path=this.buildShowPath(catId,page,flt);
  var html2=this.sdGet(path);
  if(!html2){return {blocked:this._blocked||'empty',items:[],total:0,limit:72};}
  var items2=this.parseCards(html2);
  var pg=this.parsePager(html2);
  return {items:items2,total:items2.length,limit:72,pages:pg.pages,hasNext:pg.hasNext,filters:this.parseFilters(html2)};
},
// Total line (quantum style): "共约 N 部 · 按更新时间".
// The list page carries NO exact total — only the 尾页 page count —
// so N is pages x 72 and labelled 约 (the last page is partial, so
// it reads high). Unlike kzzy, the sd pager IS trustworthy even for a
// single filter (verified live: area=中国大陆 single filter, 尾页=2,
// page 2 really has 25 cards, 0 overlap with page 1; year=2024
// single filter, 尾页=4), so the estimate is shown for any filter
// count. A single page (no pager div) shows the exact shown count.
totalLine:function(f,pages,shown,hasPager){
  var parts=[];
  if(f.area){parts.push(f.area);}
  if(f.year){parts.push(f.year);}
  if(f.letter){parts.push(f.letter);}
  var sel=parts.length?(' · 已选：'+parts.join(' / ')):'';
  if(hasPager&&pages&&pages>0){
    return '共约 '+(pages*72)+' 部 · 按更新时间'+sel;
  }
  return '共 '+shown+' 部 · 按更新时间'+sel;
},
// Small gray text for the total line — LZPro's own construction
// (pushFilters): ‘’‘’ prefix + <small> + <font color>. Same reason
// as the pills: <font size="2"> alone was a no-op on the phone.
totalText:function(s){return '‘‘’’<small><font color=#999999>'+this.esc(s)+'</font></small>';},
// Three server-side filter rows (list pages, page 1 only, expanded):
// 地区/年份/首字母. Options come from the fetched page's own filter
// panel; the active option gets the cyan sub-pill. Quantum style:
// each row is a single-line horizontal scroll row — pills + '>' +
// blank_block; no '地区/年份/首字母' text labels, the rows start
// straight at '全部…' like the site's own panel.
pushFilterRows:function(d,cat,flt,panels){
  if(!this.canFilter(cat)){return;}
  var groups=this.FILTER_GROUPS;
  for(var gi=0;gi<groups.length;gi++){
    var g=groups[gi],opts=panels[g.g]||[];
    if(!opts.length){continue;}
    for(var oi=0;oi<opts.length;oi++){
      var o=opts[oi];
      var act=(flt[g.g]||'')===o.v;
      d.push(this.pill(o.n,act,act?'hiker://empty':this.setFilter(g.g,o.v),'sub'));
    }
    d.push(this.more());
    d.push({col_type:'blank_block'});
  }
},
// Sub-category row (always visible on list pages, page 1): 全部 +
// the parent's subs, cyan sub-pills. The options come from the
// fetched page when available (listFor filters), else from CATS.
pushSubRow:function(d,cat,panels){
  var parent=this.parentOf(cat)||cat;
  var subs=null;
  if(panels&&panels.sub&&panels.sub.length){subs=panels.sub;}
  else{
    var fromCats=this.subsOf(parent);
    if(fromCats){subs=[{v:'',n:'全部类型'}].concat(fromCats);}
  }
  if(!subs||!subs.length){return;}
  for(var i=0;i<subs.length;i++){
    var s=subs[i];
    var target=s.v||parent;
    var act=(String(target)===String(cat));
    d.push(this.pill(s.n,act,act?'hiker://empty':this.setSub(target),'sub'));
  }
  d.push(this.more());
  d.push({col_type:'line_blank'});
},
// Pan name by LINK DOMAIN (not by the tab label — the tab can repeat
// or mislabel; the link is the truth): pan.quark.cn→夸克、
// drive.uc.cn→UC、pan.baidu.com→百度、alipan.com→阿里、
// pan.xunlei.com→迅雷、cloud.189.cn→天翼、guangyapan.com→光鸭、
// 123pan/123684→123、115→115、yun.139.com→移动.
panName:function(url){
  url=String(url||'');
  if(url.indexOf('pan.quark.cn')>=0){return '夸克';}
  if(url.indexOf('drive.uc.cn')>=0){return 'UC';}
  if(url.indexOf('pan.baidu.com')>=0){return '百度';}
  if(url.indexOf('alipan.com')>=0||url.indexOf('aliyundrive')>=0){return '阿里';}
  if(url.indexOf('pan.xunlei.com')>=0){return '迅雷';}
  if(url.indexOf('cloud.189.cn')>=0){return '天翼';}
  if(url.indexOf('guangyapan.com')>=0){return '光鸭';}
  if(url.indexOf('123pan')>=0||url.indexOf('123684.com')>=0){return '123';}
  if(url.indexOf('115.com')>=0||url.indexOf('115cdn.com')>=0){return '115';}
  if(url.indexOf('yun.139.com')>=0){return '移动';}
  return '网盘';
},
// Resource rows: the detail page's #download-list module holds ONE
// module-downlist with ALL rows in site order (the tab names are just
// labels — UC云盘 can repeat x3, one row each). Row: <h4>片名 - 第1集
// </h4> + <p>链接</p> — every row says 第1集 even for a 24-episode
// drama, because the link is a folder; the title is shown as-is,
// never rewritten. The <p> link has spaces around it — trim. Code
// only ever lives inside the link itself (baidu ?pwd=6688); the page
// has no "提取码" text anywhere (0 hits across all 17 samples).
parseResources:function(html){
  var out=[],m;
  var si=String(html||'').indexOf('id="download-list"');
  if(si<0){return out;}
  var seg=html.slice(si,si+40000);
  var ei=seg.indexOf('<!-- 下载列表 -->');
  if(ei>0){seg=seg.slice(0,ei);}
  var rx=/<h4>([^<]*)<\/h4>\s*<p>\s*([^<]*?)\s*<\/p>/g;
  while((m=rx.exec(seg))!==null){
    var t=this.clean(m[1]),u=this.clean(m[2]);
    if(!u||u.indexOf('http')!==0){continue;}
    var code='';
    var cm=u.match(/[?&](?:pwd|password)=([A-Za-z0-9]+)/);
    if(cm){code=cm[1];}
    out.push({title:t,url:u,code:code,pan:this.panName(u)});
  }
  return out;
},
// Pan groups in first-appearance order (the site's own row order),
// rows inside each group in site order.
groupPan:function(items){
  var groups={},ord=[],i;
  for(i=0;i<items.length;i++){
    var k=items[i].pan||'网盘';
    if(!groups[k]){groups[k]=[];ord.push(k);}
    groups[k].push(items[i]);
  }
  var out=[];
  for(i=0;i<ord.length;i++){out.push({name:ord[i],items:groups[ord[i]]});}
  return out;
},
// Related films: the 相关影片 module's own cards (module-item),
// minus this title, capped at 12. The 正在热播 module after it is
// site-wide hot, not related — the slice stops at the next module.
parseRelated:function(html,selfId){
  var out=[];
  var hi=String(html||'').indexOf('相关影片</h2>');
  if(hi<0){return out;}
  var seg=html.slice(hi,hi+30000);
  var ni=seg.indexOf('<div class="module">');
  if(ni>0){seg=seg.slice(0,ni);}
  var items=this.parseCards(seg);
  for(var i=0;i<items.length&&out.length<12;i++){
    if(String(items[i].id)===String(selfId)){continue;}
    out.push(items[i]);
  }
  return out;
},
// Same as the site's appendCode (kzzy detail.js): put the extraction
// code into the share URL when it is not already there.
appendCode:function(url,code){
  url=String(url||'');code=String(code||'');
  if(!code){return url;}
  if(/[?&](pwd|password)=/.test(url)){return url;}
  return url+(url.indexOf('?')>=0?'&':'?')+'pwd='+encodeURIComponent(code);
},
// Jump to the matching pan rule (copied from 库库光影 v2-v9, same
// address forms from the rule files the user sent — nothing invented).
// Domain-based: aliyundrive/alipan -> 云盘君.简, pan.quark.cn /
// drive.uc.cn -> Quark.简, pan.baidu.com -> 百度云盘, pan.xunlei.com
// -> 迅雷, cloud.189.cn -> 天翼网盘, guangyapan.com -> 光鸭云盘
// (diaoyong entry; the code rides inside the URL as ?code= — the
// 光鸭云盘 rule's parseShareUrl only reads ?code=, ?pwd= is NOT
// recognised), 115.com/115cdn.com/anxia.com -> 115.简 (115Share page,
// code rides in the sc text as ?pwd=), yun.139.com -> 移动云盘
// (diaoyong page, code appended as ' 提取码:<code>'), 123pan /
// 123684.com -> 123云盘 (diaoyong page; *.share.123pan.cn/123pan/
// <key> links are normalised to the rule's own canonical
// https://www.123pan.com/s/<key> form; a bare 123pan.cn form the
// rule's parser cannot read returns null). Anything else returns null
// (browser row only, never invent a rule address). NOTE: only
// 夸克/UC/百度 have ever been seen on this site (17 detail samples);
// the other six branches are copied verbatim from kzzy and untested
// against sd links — the phone test must confirm them if such a
// share ever shows up here.
jumpInfo:function(url,code){
  url=String(url||'');code=String(code||'');
  if(url.indexOf('aliyundrive.com')>=0||url.indexOf('aliyundrive.net')>=0||url.indexOf('alipan.com')>=0){
    return {rule:'云盘君.简',pan:'阿里云盘',label:'🚀 跳转阿里云盘',jump:'hiker://page/aliyun?page=fypage&realurl='+encodeURIComponent(url)+'&rule=云盘君.简'};
  }
  if(url.indexOf('://pan.quark.cn')>=0){
    return {rule:'Quark.简',pan:'夸克',label:'🚀 跳转夸克网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://drive.uc.cn')>=0){
    return {rule:'Quark.简',pan:'UC',label:'🚀 跳转 UC 网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://pan.baidu.com')>=0){
    return {rule:'百度云盘',pan:'百度',label:'🚀 跳转百度云盘',jump:'hiker://page/fxlj?rule=百度云盘&realurl='+url};
  }
  if(url.indexOf('://pan.xunlei.com')>=0){
    return {rule:'迅雷',pan:'迅雷',label:'🚀 跳转迅雷云盘',jump:'hiker://page/diaoyong?rule=迅雷&page=fypage#'+url};
  }
  // 光鸭云盘 share link (kzzy v8): the 光鸭云盘 rule's own diaoyong
  // page documents "hiker://page/diaoyong?rule=光鸭云盘&page=fypage&
  // realurl=" + encodeURIComponent(input); its share_get parses
  // shareKey AND sharePwd out of the URL itself (?code= / 提取码文字
  // / #? + 4 chars) — there is NO separate sharePwd parameter, so
  // the code must ride inside the URL as ?code=. Only if a separate
  // code were ever supplied and the URL had no code= do we append
  // ?code=<code> (the rule's own form, not an invented param).
  if(url.indexOf('guangyapan.com')>=0){
    var u=url;
    if(code&&u.indexOf('code=')<0){u=u+(u.indexOf('?')>=0?'&':'?')+'code='+encodeURIComponent(code);}
    return {rule:'光鸭云盘',pan:'光鸭',label:'🚀 跳转光鸭云盘',jump:'hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl='+encodeURIComponent(u)};
  }
  if(url.indexOf('cloud.189.cn')>=0||url.indexOf('content.21cn.com')>=0){
    return {rule:'天翼网盘',pan:'天翼',label:'🚀 跳转天翼网盘',jump:'hiker://page/diaoyong?rule=天翼网盘&realurl='+encodeURIComponent(url)};
  }
  // 115.简 share link (kzzy v9): its own "115分享" (115Share) page
  // reads sc (share text) + rc (code fallback) and runs
  // api.share.normalize(sc, rc); entry (per the file):
  // hiker://page/115Share?rule=115.简&page=fypage&nav={timestamp}&
  // sc={encodeURIComponent(share text)}; nav is a fresh-entry token
  // (Date.now()); the code rides inside the sc text as ?pwd=
  // (appendCode already put it there), so no separate rc param.
  if(url.indexOf('115.com')>=0||url.indexOf('115cdn.com')>=0||url.indexOf('anxia.com')>=0){
    return {rule:'115.简',pan:'115',label:'🚀 跳转115网盘',jump:'hiker://page/115Share?rule=115.简&page=fypage&nav='+Date.now()+'&sc='+encodeURIComponent(url)};
  }
  // 移动云盘 share link (kzzy v9): its own "调用" (diaoyong) page
  // documents hiker://page/diaoyong?rule=移动云盘&page=fypage&
  // realurl= + encodeURIComponent(input); its parseShareUrl only
  // recognises yun.139.com/.../i/<key> and only takes the code from
  // "提取码:<4 chars>" text (a bare ?pwd= in the URL is NOT
  // recognised). So the code is appended as ' 提取码:<code>' here,
  // in the jump address only — appendCode is untouched, so the
  // browser row keeps a clean URL.
  if(url.indexOf('yun.139.com')>=0){
    var inp=url;
    if(code){inp=inp+' 提取码:'+code;}
    return {rule:'移动云盘',pan:'移动',label:'🚀 跳转移动云盘',jump:'hiker://page/diaoyong?rule=移动云盘&page=fypage&realurl='+encodeURIComponent(inp)};
  }
  // 123云盘 share link (kzzy v9): its own "调用" (diaoyong) page
  // documents hiker://page/diaoyong?rule=123云盘&page=fypage&
  // realurl= + encodeURIComponent(input); its parseShareUrl only
  // recognises 123*.com /s/<key> or /share/<key>. sd's 123 items
  // (if any appear) would be *.share.123pan.cn/123pan/<key>, which
  // that parser does NOT recognise (shareKey='' -> "分享链接格式错
  // 误"), so the host+path are normalised to the rule's own
  // canonical form https://www.123pan.com/s/<key> with the SAME
  // shareKey from the site data (?pwd=<code> when a code is present
  // — the rule's pwdPatterns accept ?pwd= / ?code= / ?key= / ?密码=).
  // A bare 123pan.cn form (e.g. /s/<key>) the parser cannot read
  // either (it needs a *123*.com host), so it returns null (browser
  // row only); 123684.com IS a *123*.com host and passes through.
  // The normalisation is NOT verified end-to-end live (the 123
  // config API apigate.123795.com returns 000 from this machine),
  // so the phone test must confirm the jump really opens the share.
  if(url.indexOf('123pan')>=0||url.indexOf('123684.com')>=0){
    var u2=url;
    var km=u2.match(/123pan\.(?:cn|com)\/123pan\/([A-Za-z0-9_-]+)/);
    if(km){
      var pwd=code;
      if(!pwd){var pm=u2.match(/[?&](?:pwd|password|code|key|密码)=([A-Za-z0-9]{4})/i);if(pm){pwd=pm[1];}}
      u2='https://www.123pan.com/s/'+km[1]+(pwd?'?pwd='+pwd:'');
    }else if(u2.indexOf('123pan.cn')>=0&&!/[?&](?:sharekey|key)=[A-Za-z0-9_-]+/i.test(u2)){
      return null;
    }
    return {rule:'123云盘',pan:'123',label:'🚀 跳转123云盘',jump:'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(u2)};
  }
  return null;
},
hasRule:function(title){
  try{return fetch('hiker://home@'+title).length>15;}catch(e){return false;}
},
detailFor:function(id,title,pic,note){
  var html=this.sdGet('/index.php/vod/detail/id/'+id+'.html');
  if(!html){return {blocked:this._blocked||'empty'};}
  var tm=html.match(/<h1 class="page-title">([^<]*)<\/h1>/);
  if(tm){var tt=this.clean(tm[1]);if(tt){title=tt;}}
  var badges=[],infos=[];
  // Scope the aux lookups to the video-info-aux block: the page has
  // earlier /vod/type/id/ links (nav + category cloud) whose titles
  // would win a whole-page first match (verified: the first title=
  // match is 闪电电影, the aux's own link is 闪电剧集).
  var auxStart=html.indexOf('video-info-aux');
  var auxHtml=auxStart>=0?html.slice(auxStart,auxStart+3000):html;
  var typeM=auxHtml.match(/<a[^>]*href="\/index\.php\/vod\/type\/id\/\d+\.html"[^>]*title="([^"]*)"/);
  var typeName=typeM?this.clean(typeM[1]):'';
  var cls=[],cm;
  var crx=/<a[^>]*href="\/index\.php\/vod\/show\/class\/([^\/"]+)\/id\/\d+\.html"[^>]*>([^<]*)<\/a>/g;
  while((cm=crx.exec(auxHtml))!==null){var cn=this.clean(cm[2]);if(cn&&cls.indexOf(cn)<0){cls.push(cn);}}
  if(typeName){badges.push(typeName);}
  for(var ci=0;ci<cls.length&&badges.length<4;ci++){badges.push(cls[ci]);}
  var yearM=auxHtml.match(/<a[^>]*href="\/index\.php\/vod\/show\/id\/\d+\/year\/(\d+)\.html"[^>]*>([^<]*)<\/a>/);
  var year=yearM?this.clean(yearM[2]||yearM[1]):'';
  var areaM=auxHtml.match(/<a[^>]*href="\/index\.php\/vod\/show\/area\/([^\/"]+)\/id\/\d+\.html"[^>]*>([^<]*)<\/a>/);
  var area='';
  if(areaM){area=this.clean(areaM[2]);if(!area){try{area=decodeURIComponent(areaM[1]);}catch(e){area=areaM[1];}}}
  // Status: ONLY the "集数：" row (e.g. 更新至第04集 / 第24集完结 /
  // 已完结). Do NOT take the first "更新至第XX集" in the page — that
  // can belong to another title (verified: sd_d_182511's first hit
  // is 更新至第04集 from elsewhere, while this title's own row says
  // 第24集完结). No 集数 row = no status (movies/variety usually).
  var status='';
  var sm=html.match(/集数：<\/span>\s*<div class="video-info-item">([^<]*)<\/div>/);
  if(sm){status=this.clean(sm[1]);}
  if(status){infos.push(['状态',status]);}
  var dirM=html.match(/导演：<\/span>\s*<div class="video-info-item video-info-actor">([\s\S]{0,800}?)<\/div>/);
  var director=dirM?this.clean(dirM[1]).replace(/^[\s\/]+|[\s\/]+$/g,''):'';
  if(director){infos.push(['导演',director]);}
  if(year){infos.push(['年代',year]);}
  if(area){infos.push(['地区',area]);}
  var actM=html.match(/主演：<\/span>\s*<div class="video-info-item video-info-actor">([\s\S]{0,6000}?)<\/div>/);
  var actor=actM?this.clean(actM[1]).replace(/^[\s\/]+|[\s\/]+$/g,''):'';
  // Intro: sqjj_a is the FULL text (display:none in the HTML, but
  // present); zkjj_a is only the short preview. Strip the toggle
  // spans ([收起部分] / [展开全部]).
  var intro='';
  var im=html.match(/<p class="sqjj_a"[^>]*>([\s\S]*?)<\/p>/);
  if(im){intro=this.clean(im[1]).replace(/\[收起部分\]/g,'');}
  if(!intro){
    var im2=html.match(/<p class="zkjj_a"[^>]*>([\s\S]*?)<\/p>/);
    if(im2){intro=this.clean(im2[1]).replace(/\[展开全部\]/g,'');}
  }
  if(!pic){
    var pm=html.match(/<div class="video-cover[\s\S]{0,800}?data-src="([^"]+)"/);
    if(pm){pic=pm[1];}
  }
  var res=this.parseResources(html);
  var related=this.parseRelated(html,id);
  return {title:title,pic:pic,note:note,badges:badges,infos:infos,actor:actor,intro:intro,status:status,res:res,related:related};
},
searchFor:function(kw,page){
  var q=encodeURIComponent(kw);
  var path=(!page||page<=1)?'/index.php/vod/search.html?wd='+q:'/index.php/vod/search/page/'+page+'/wd/'+q+'.html';
  var html=this.sdGet(path);
  if(!html){return {blocked:this._blocked||'empty',items:[],total:0};}
  var items=[],seen={};
  var parts=String(html).split('<div class="module-search-item">');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    var im=c.match(/href="\/index\.php\/vod\/detail\/id\/(\d+)\.html"/);
    if(!im){continue;}
    var id=im[1];
    if(seen[id]){continue;}
    var title='';
    var tm=c.match(/<h3><a[^>]*>([^<]*)<\/a><\/h3>/);
    if(tm){title=this.clean(tm[1]);}
    if(!title){
      var tm2=c.match(/title="([^"]*)"/);
      if(tm2){title=this.clean(tm2[1]).replace(/^立刻播放/,'');}
    }
    if(!title){continue;}
    var pic='';
    var pm=c.match(/data-src="([^"]+)"/);
    if(pm){pic=pm[1];}
    var serial='';
    var sm=c.match(/class="video-serial"[^>]*>([^<]*)<\/a>/);
    if(sm){serial=this.clean(sm[1]);}
    var typeM=c.match(/<a[^>]*href="\/index\.php\/vod\/type\/id\/\d+\.html"[^>]*title="([^"]*)"/);
    var typ=typeM?this.clean(typeM[1]):'';
    var yM=c.match(/\/vod\/search\/year\/(\d+)\.html[^>]*>([^<]*)</);
    var yr=yM?this.clean(yM[2]||yM[1]):'';
    var aM=c.match(/\/vod\/search\/area\/([^"\/]+)\.html[^>]*>([^<]*)</);
    var ar='';
    if(aM){ar=this.clean(aM[2]);if(!ar){try{ar=decodeURIComponent(aM[1]);}catch(e){ar=aM[1];}}}
    // video-serial carries quality words (HD中字/HD国语) as often as
    // real status — only a status pattern joins the note.
    var stat='';
    if(serial&&/全\d+集|第\d+(?:-\d+)?集完结|第\d+(?:-\d+)?集|更新至\d+集|正片|已完结|完结/.test(serial)){stat=serial;}
    var bits=[];
    if(stat){bits.push(stat);}
    if(yr){bits.push(yr);}
    if(typ){bits.push(typ);}
    if(ar){bits.push(ar);}
    if(this.isBlocked(title)||this.isBlocked(typ)){continue;}
    seen[id]=1;
    items.push({id:id,title:title,pic:pic,note:bits.join(' · ')});
  }
  var pg=this.parsePager(html);
  return {items:items,total:items.length,pages:pg.pages,hasNext:pg.hasNext};
},
detailUrl:function(id,title,pic,note){
  return 'hiker://empty?page=fypage&id='+encodeURIComponent(id||'')+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'&note='+encodeURIComponent(note||'')+'&site=sd#noHistory#@rule=js:$.require("csdown").detail("sd")';
},
resUrl:function(id,idx,title,pic){
  return 'hiker://empty?page=fypage&id='+encodeURIComponent(id||'')+'&idx='+idx+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'#noHistory#@rule=js:$.require("csdown").resPage("sd")';
},
detailPageUrl:function(id){return this.HOST+'/index.php/vod/detail/id/'+id+'.html';},
addFav:function(it){
  var a=this.store('sd_fav');
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(it.id)){return 'hiker://empty';}}
  a.unshift(it);this.saveStore('sd_fav',a);return 'hiker://empty';
},
toggleFav:function(id,title,pic,note){
  var a=this.store('sd_fav'),out=[],found=false;
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(id)){found=true;continue;}out.push(a[i]);}
  if(!found){out.unshift({id:id,title:title,pic:pic,note:note});}
  this.saveStore('sd_fav',out);refreshPage(false);return 'hiker://empty';
},
recordHist:function(id,title,pic){
  var h=this.store('sd_hist'),out=[];
  out.push({id:id,title:title,pic:pic||'',note:''});
  for(var i=0;i<h.length&&out.length<50;i++){if(String(h[i].id)===String(id)){continue;}out.push(h[i]);}
  this.saveStore('sd_hist',out);
},
curCat:function(){
  var c=this.getVar('sd_cat','');
  if(!c){c='new';}
  return c;
},
pushBanner:function(d,slides){
  // 咸鱼影视🐟·金牌版轮播 — copied from that rule's own tpl page
  // (~/workspace/user/files/___14_zgj7.txt, bannerCard; the same code
  // kzzy v10 landed verbatim, only the rule name + data source differ
  // here). 横向自动滚动条 + 圆点 + 模糊背景：two blurred bg layers
  // cross-fade to the current card's poster; the track is duplicated
  // for a seamless loop and auto-scrolls via requestAnimationFrame;
  // dots follow the card; the magnifier opens search. Cards are
  // 96x144 (STEP=106). The card click is a document-level interceptor:
  // bridge.open({rule:'影视聚合', title, url}) with a location.href
  // fallback. The .ep gold line is the slide's real episode status
  // (parseSlides only sets it when the banner info matches an
  // episode-status pattern; wall-fill cards have none, so no .ep is
  // drawn for them). The whole HTML is inlined as a data: URL, no
  // jsLoadingInject. One deliberate difference from kzzy: NO
  // referrer-policy attribute on any img — sd's poster hosts have no
  // Referer requirement (verified: normal direct links), and the task
  // says not to add it.
  var A=[];
  for(var i=0;i<slides.length&&A.length<8;i++){
    var r=slides[i];
    if(!r.pic){continue;}
    A.push({u:this.detailUrl(r.id,r.title,r.pic,r.note),n:r.title,p:r.pic,r:(r.status||'')});
  }
  if(A.length<2){return;}
  var H=[];
  H.push('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>');
  H.push('*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%;overflow:hidden;background:#0b0e12;font-family:-apple-system,"PingFang SC",Roboto,sans-serif}');
  H.push('.w{position:relative;height:100%;overflow:hidden;padding-top:10px}');
  H.push('.bg{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .55s;z-index:0}');
  H.push('.bg img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(16px) brightness(.58);transform:scale(1.18)}');
  H.push('.tr{display:flex;align-items:flex-start;padding-left:12px;will-change:transform;position:relative;z-index:2}');
  H.push('.cd{width:96px;flex:0 0 auto;margin-right:10px;position:relative;text-decoration:none;display:block;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}');
  H.push('.pw{position:relative;width:96px;height:144px;border-radius:8px;overflow:hidden;background:#1a1f27;box-shadow:0 6px 16px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.28);transition:transform .12s ease}');
  H.push('.cd:active .pw{transform:scale(.955)}');
  H.push('.pw img{width:100%;height:100%;object-fit:cover;display:block}');
  H.push('.ep{position:absolute;left:0;right:0;bottom:0;padding:2px 4px 3px;background:linear-gradient(transparent,rgba(0,0,0,.75));font-size:9px;line-height:14px;color:#ffd84d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.nm{margin-top:6px;font-size:11px;line-height:15px;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.dg{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;align-items:center;z-index:3}');
  H.push('.dg i{display:block;width:5px;height:5px;margin:0 3px;border-radius:50%;background:rgba(255,255,255,.34);transition:all .25s}');
  H.push('.dg i.on{width:12px;border-radius:3px;background:#ffd84d}');
  H.push('.so{position:absolute;right:10px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}');
  H.push('</style></head><body><div class="w"><div class="bg" id="bg1"><img alt=""></div><div class="bg" id="bg2"><img alt=""></div><div class="tr" id="tr">');
  for(var i=0;i<A.length;i++){H.push('<a class="cd" data-p="'+this.esc(A[i].p)+'" data-u="'+this.esc(A[i].u)+'" href="'+this.esc(A[i].u)+'" data-t="'+this.esc(A[i].n)+'"><div class="pw"><img src="'+this.esc(A[i].p)+'" alt="" onerror="this.style.opacity=0">'+(A[i].r?'<div class="ep">'+this.esc(A[i].r)+'</div>':'')+'</div><div class="nm">'+this.esc(A[i].n)+'</div></a>');}
  H.push('</div><div class="dg" id="dg"></div><div class="so" id="so"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg></div></div><script>');
  H.push('var RN="影视聚合",TN="详情";');
  H.push('var tr=document.getElementById("tr"),dg=document.getElementById("dg"),hold=0;');
  H.push('tr.innerHTML=tr.innerHTML+tr.innerHTML;');
  H.push('function pause(){hold=Date.now()+520}document.addEventListener("touchstart",pause,true);document.addEventListener("mousedown",pause,true);');
  H.push('document.addEventListener("click",function(ev){var t=ev.target;while(t&&t.tagName!="A"){t=t.parentNode}if(!t){return}var u=t.getAttribute("data-u");if(!u){return}ev.preventDefault();ev.stopPropagation();var bu=u.replace("?page=","?rule="+encodeURIComponent(RN)+"&page=");var fr="";var ri=u.indexOf("@rule=");if(ri>=0){fr=u.substring(ri+6);}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:(t.getAttribute("data-t")||TN),url:bu,findRule:fr,group:"",col_type:"movie_3",extra:{}}));return}catch(e2){}}location.href=u;},false);');
  H.push('var soEl=document.getElementById("so");if(soEl){soEl.onclick=function(ev){if(ev&&ev.stopPropagation){ev.stopPropagation();}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:"搜索",url:"hiker://page/so?rule=影视聚合",findRule:"js:$.require(\"csdown\").soPage()",group:"",col_type:"movie_1",extra:{}}));return}catch(e2){}}location.href="hiker://page/so?rule=影视聚合";};}');
  H.push('var N='+A.length+',STEP=106,L=N*STEP,px=0,tgt=-1,ds=[];var b1=document.getElementById("bg1"),b2=document.getElementById("bg2"),bc=1,lbg="",csx=tr.getElementsByTagName("a"),U=[],sq=0;for(var k=0;k<N;k++)U.push(csx[k].getAttribute("data-p")||"");');
  H.push('function sb(k){var u=U[k];if(!u||u===lbg)return;lbg=u;sq++;var my=sq,nx=bc===1?b2:b1,od=bc===1?b1:b2,im=nx.getElementsByTagName("img")[0];im.onload=function(){if(my!==sq)return;nx.style.opacity=1;od.style.opacity=0;bc=bc===1?2:1};im.onerror=function(){if(my===sq)lbg=""};im.src=u}');
  H.push('for(var k=0;k<N;k++){var d=document.createElement("i");d.setAttribute("data-k",k);d.className=k===0?"on":"";dg.appendChild(d);ds.push(d)}');
  H.push('function rd(){tr.style.transform="translate3d(-"+px+"px,0,0)";var c=Math.round(px/STEP)%N;if(c<0)c+=N;for(var k=0;k<N;k++)ds[k].className=k===c?"on":"";sb(c)}');
  H.push('function go(k){tgt=Math.round((px-k*STEP)/L)*L+k*STEP}');
  H.push('for(var k=0;k<N;k++){ds[k].onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();go(parseInt(this.getAttribute("data-k"),10));return false}}');
  H.push('function loop(){if(Date.now()<hold){requestAnimationFrame(loop);return}if(tgt>=0){var d=tgt-px;if(Math.abs(d)<0.6){px=tgt;tgt=-1}else{px+=d*0.16}}else{px+=0.30}if(px>=L)px-=L;if(px<0)px+=L;rd();requestAnimationFrame(loop)}');
  H.push('rd();requestAnimationFrame(loop);');
  H.push('</script></body></html>');
  d.push({col_type:'x5_webview_single',url:'data:text/html;charset=utf-8,'+encodeURIComponent(H.join('')),desc:'192&&list',extra:{showProgress:false,imgLongClick:false}});
},
pushTop:function(d,active){
  for(var i=0;i<this.CATS.length;i++){
    var c=this.CATS[i];
    var act=(active===c.id)||(c.subs&&this.parentOf(active)===c.id);
    // Every cat pill goes through toggleCat: it sets the cat, and for
    // filterable cats (parents/subs) it also toggles the filter panel.
    d.push(this.pill(c.n,act,this.setCat(c.id)));
  }
  d.push(this.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  d.push(this.pill('♡ 追剧',active==='fav',active==='fav'?'hiker://empty':this.setCat('fav')));
  d.push(this.pill('▶ 看过',active==='hist',active==='hist'?'hiker://empty':this.setCat('hist')));
  d.push(this.pill('🔍 搜索',false,'hiker://page/so?rule=影视聚合'));
  d.push(this.more());
  d.push({col_type:'blank_block'});
},
pushHeadCard:function(d,info){
  var acc=this.ACC,acc2=this.ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:15px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:9px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,'+acc2+',#7FE3F5)}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:10px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+this.esc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+this.esc(info.l[j][0])+'</b>'+this.esc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+this.esc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+this.esc(info.p)+'" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+this.esc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'168&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsSd,html)}});
},
// Intro expand, exactly after 量子资源 LZPro's pushIntro (decoded:
// threshold and preview are 60 chars, not the 100 the 看看鸭 rewrite
// uses). One rich_text row, the whole thing wrapped in <small> (the
// tiny font), "简介：" in #999999, text in #666666; longer than 60
// chars it shows the first 60 + '…' plus a text_center_1 toggle row
// ('‘‘’’ + <small> + ACC2 + 展开全部 ▾ / 收起 ▴, no divider line)
// whose lazyRule flips the per-title myVar and refreshes the page.
pushIntro:function(d,syn,id){
  if(!syn){return;}
  syn=this.clean(syn);
  if(!syn){return;}
  var expanded=false;
  try{expanded=getMyVar('sd_intro_'+id,'0')==='1';}catch(e){}
  var isLong=syn.length>60;
  var shown=(isLong&&!expanded)?syn.slice(0,60)+'…':syn;
  d.push({title:'<small><font color="#999999">简介：</font><font color="#666666">'+this.esc(shown)+'</font></small>',col_type:'rich_text',url:'hiker://empty'});
  if(isLong){
    d.push({title:'‘‘’’<small><font color="'+this.ACC2+'">'+(expanded?'收起 ▴':'展开全部 ▾')+'</font></small>',col_type:'text_center_1',extra:{lineVisible:false},url:$('#noLoading#').lazyRule(function(i){try{putMyVar('sd_intro_'+i,getMyVar('sd_intro_'+i,'0')==='1'?'0':'1');}catch(e){}refreshPage(false);return 'hiker://empty';},id)});
  }
},
// Poster wall (col_type movie_3_marquee, like LZPro's own cards().
// Titles stay PLAIN TEXT: 看看剧情 v3/v4 proved on the phone that the
// app never parses HTML in wall titles — <font> shows literally.
// LZPro itself uses plain titles in marquee, so the wall title size
// is the app default. No episode status is overlaid: the wall note is
// 年份·类型·地区 from the caption, nothing invented.
wall:function(d,rows,prefix){
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    if(!r.pic||!r.title){continue;}
    d.push({title:this.esc(r.title),url:this.detailUrl(r.id,r.title,r.pic||'',r.note||''),pic:r.pic||'',desc:r.note||'',col_type:'movie_3_marquee',extra:{id:(prefix||'sd')+'_'+i,longClick:[{title:'❤ 加入追剧',js:$.toString(function(it){return $.require('csdown').Sd.addFav(it);},{id:r.id,title:r.title,pic:r.pic||'',note:r.note||''})}]}});
  }
},
home:function(){
  var d=[];
  try{
    try{setPageTitle('闪电优汐');}catch(e){}
    var cat=this.curCat();
    var page=1;try{page=parseInt(MY_PAGE,10)||1;}catch(e){}
    var flt=this.canFilter(cat)?this.getFilters(cat):{area:'',year:'',letter:''};
    var fsig=this.filterSig(cat,flt);
    if(this.canFilter(cat)){
      // A filter tap refreshes this page; if the app kept the old
      // MY_PAGE, force page 1 for the new filter set. Only when a
      // previous signature exists: on the first render of a cat
      // there is nothing to compare against, so trust MY_PAGE.
      var prevSig=this.getVar('sd_fsig_'+cat,'');
      if(prevSig!==''&&prevSig!==fsig){page=1;}
      try{putMyVar('sd_fsig_'+cat,fsig);}catch(e){}
    }
    if(cat==='fav'||cat==='hist'){
      this.pushTop(d,cat);
      var list=this.store(cat==='fav'?'sd_fav':'sd_hist');
      if(!list.length){d.push({title:cat==='fav'?'追剧还是空的，长按海报或点详情里的 ♡ 追剧加入':'还没打开过资源，点详情里的网盘条目会记在这里',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,list,cat);}
      d.push(this.footer());
      try{setResult(d);}catch(e){}
      return d;
    }
    var res=this.listFor(cat,page);
    if(!res){
      this.pushTop(d,cat);
      d.push({title:'这个分类的接口没连上，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    if(res.blocked){
      this.pushTop(d,cat);
      if(res.blocked==='sys'){
        d.push({title:'站方提示没有权限访问这个分类（可能需要会员），点这里用浏览器打开',col_type:'text_1',url:'web://'+this.HOST+this.buildShowPath(cat,page,flt)});
      }else{
        d.push({title:'这个分类暂时打不开，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    var seenKey='sd_seen_'+cat+'_'+this.hash(fsig);
    var seenIds=[];
    try{var sv=this.getVar(seenKey,'');if(sv){seenIds=sv.split(',');}}catch(e){}
    if(page===1){seenIds=[];}
    var fresh=[];
    for(var fi=0;fi<res.items.length;fi++){
      var fid=String(res.items[fi].id);
      if(seenIds.indexOf(fid)<0){fresh.push(res.items[fi]);seenIds.push(fid);}
    }
    if(seenIds.length>1200){seenIds=seenIds.slice(seenIds.length-1200);}
    try{putMyVar(seenKey,seenIds.join(','));}catch(e){}
    res.items=fresh;
    var isLast=false;
    if(res.pages&&res.pages>0){isLast=(page>=res.pages);}
    else if(typeof res.hasNext!=='undefined'){isLast=!res.hasNext;}
    else{isLast=(res.items.length===0);}
    if(page===1){
      // Banner only on 最新 (quantum style — LZPro home only
      // pushBanner when channel==='new'). On list pages the carousel
      // collapses away; back on 最新 it comes back.
      if(cat==='new'&&res.items.length>=2){this.pushBanner(d,this.bannerSlides(res));}
      this.pushTop(d,cat);
      if(this.canFilter(cat)){this.pushSubRow(d,cat,res.filters||{});}
      if(this.getVar('sd_fopen','')===cat){this.pushFilterRows(d,cat,flt,res.filters||{});}
      if(cat==='new'){d.push({title:this.totalText('共 '+res.total+' 部 · 按更新时间'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else{
        var tl=this.totalLine(flt,res.pages,res.items.length,res.pages>1);
        if(tl){d.push({title:this.totalText(tl),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      }
      if(!res.items.length){d.push({title:'这个分类下没有片子，换个分类试试',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,res.items,cat+'_'+page);}
      if(isLast){d.push(this.footer());}
    }else{
      if(!res.items.length){d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});}
      else{
        this.wall(d,res.items,cat+'_'+page);
        if(isLast){d.push(this.footer());}
      }
    }
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
detail:function(){
  var d=[];
  try{
    var id=this.qs('id');
    var title=this.qs('title'),pic=this.qs('pic'),note=this.qs('note');
    try{setPageTitle('');}catch(e){}
    // Reset the pan-group selection only when entering a DIFFERENT
    // title, so tapping a group pill (which refreshes this same
    // detail page) does not lose the selection.
    var curDet=String(id);
    if(this.getVar('sd_lastdet','')!==curDet){
      try{putMyVar('sd_lastdet',curDet);putMyVar('sd_pan','');}catch(e){}
    }
    d.push({col_type:'blank_block'});
    if(!id){
      d.push({title:'没找到这部片子，返回再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(id,title,pic,note);
    if(!det||det.blocked){
      if(det&&det.blocked==='sys'){
        d.push({title:'站方提示没有权限访问这部片子，点这里用浏览器打开',col_type:'text_center_1',url:'javascript:;'});
        d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(id)});
      }else{
        d.push({title:'没抓到详情，请稍后重试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    title=det.title||title;pic=det.pic||pic;note=det.note||note;
    this.pushHeadCard(d,{t:title,p:pic,b:det.badges||[],l:det.infos||[]});
    var favs=this.store('sd_fav'),isFav=false;
    for(var fi=0;fi<favs.length;fi++){if(String(favs[fi].id)===String(id)){isFav=true;break;}}
    d.push({title:isFav?'““””<small><font color="'+this.ACC+'">♥ 已追剧</font></small>':'““””<small>♡ 追剧</small>',col_type:'text_2',url:$('#noLoading#').lazyRule(function(a,b,c,e){return $.require('csdown').Sd.toggleFav(a,b,c,e);},id,title,pic,note)});
    d.push({title:'““””<small>🌐 在网站打开</small>',col_type:'text_2',url:this.detailPageUrl(id)});
    if(det.actor){d.push({title:'‘‘’’<small><font color=#888888>主演：'+this.esc(det.actor.split(/[\s,，、\/]+/).filter(function(x){return x;}).slice(0,8).join(' / '))+'</font></small>',col_type:'text_1',url:'javascript:;'});}
    this.pushIntro(d,det.intro||'',id);
    var items=det.res||[];
    if(!items.length){
      d.push({title:'‘‘’’<small>这个片子暂无网盘资源</small>',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(id)});
    }else{
      var groups=this.groupPan(items);
      var gname=this.getVar('sd_pan','');
      var gidx=0;
      for(var gi=0;gi<groups.length;gi++){if(groups[gi].name===gname){gidx=gi;break;}}
      for(var gj=0;gj<groups.length;gj++){
        var g=groups[gj];
        d.push(this.pill(g.name+'（'+g.items.length+'）',gj===gidx,gj===gidx?'hiker://empty':$('#noLoading#').lazyRule(function(vv){putMyVar('sd_pan',vv);refreshPage(false);return 'hiker://empty';},g.name),'sub'));
      }
      d.push({col_type:'line_blank'});
      // Flat index across groups, in display order — resPage resolves
      // the same way, so the index is stable between the two pages.
      var shown=groups[gidx].items;
      var baseIdx=0;
      for(var bk=0;bk<gidx;bk++){baseIdx+=groups[bk].items.length;}
      for(var pi=0;pi<shown.length;pi++){
        var it=shown[pi];
        var ptitle=it.title||'未命名资源';
        var pdesc=it.pan||'网盘';
        if(it.code){pdesc+=(' · 提取码 '+it.code);}
        d.push({title:'‘‘’’<small>'+this.esc(ptitle)+'</small>',desc:pdesc,col_type:'text_1',url:this.resUrl(id,baseIdx+pi,it.title,pic)});
      }
    }
    if(det.related&&det.related.length){
      d.push({title:'‘‘’’<font color="'+this.ACC+'">▍</font><small><b>相关影片</b></small>',col_type:'text_1',url:'hiker://empty'});
      this.wall(d,det.related,'rel');
    }
    d.push({title:'‘‘’’<small>本站只提供网盘资源，没有在线播放 · 点条目查看链接和提取码</small>',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'‘‘’’<small><font color=#D0D0D0>— 到底啦 —</font></small>',col_type:'text_center_1',url:'javascript:;'});
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
resPage:function(){
  var d=[];
  try{
    var id=this.qs('id'),idx=parseInt(this.qs('idx'),10)||0;
    var title=this.qs('title'),pic=this.qs('pic');
    try{setPageTitle('');}catch(e){}
    d.push({col_type:'blank_block'});
    var detUrl=this.detailPageUrl(id);
    if(!id){
      d.push({title:'这条资源打不开了，返回详情页再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(id,title,pic,'');
    if(!det||det.blocked){
      d.push({title:'资源列表没抓到，点下面重新加载',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:detUrl});
      try{setResult(d);}catch(e){}
      return d;
    }
    var flat=[];
    var groups=this.groupPan(det.res||[]);
    for(var gi=0;gi<groups.length;gi++){for(var ii=0;ii<groups[gi].items.length;ii++){flat.push(groups[gi].items[ii]);}}
    var it=flat[idx]||null;
    if(!it&&title){
      for(var i=0;i<flat.length;i++){if(flat[i].title===title){it=flat[i];idx=i;break;}}
    }
    if(!it){
      d.push({title:'这条资源找不到了，返回详情页重新进一次',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(id,title,'','')});
      try{setResult(d);}catch(e){}
      return d;
    }
    this.recordHist(id,title,pic);
    d.push({title:this.esc(it.title||title||'未命名资源'),col_type:'text_1',url:'javascript:;'});
    d.push({title:'网盘：'+(it.pan||'网盘'),col_type:'text_1',url:'javascript:;'});
    var full=this.appendCode(it.url,it.code);
    d.push({title:'链接：'+full,col_type:'text_1',url:'javascript:;'});
    if(it.code){d.push({title:'提取码：'+it.code,col_type:'text_1',url:'javascript:;'});}
    else{d.push({title:'无提取码',col_type:'text_1',url:'javascript:;'});}
    var ji=this.jumpInfo(full,it.code||'');
    if(ji){
      if(this.hasRule(ji.rule)){
        d.push({title:ji.label,col_type:'text_1',url:ji.jump});
      }else{
        d.push({title:'想直接跳转'+ji.pan+'，需先装'+ji.rule+'规则',col_type:'text_center_1',url:'javascript:;'});
      }
    }
    d.push({title:'🌐 打开网盘链接',col_type:'text_1',url:full});
    d.push({title:'在网盘页里打开，转存到自己的盘；提取码在上面',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(id,title,'','')});
    d.push(this.footer());
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
},
    Hj: {
NAME:'Hj',
ACC:'#6C5CE7',ACC2:'#00B8D9',
HOST:'https://www.huanjuanwp.shop',
// No verify gate on this site (verified 2026-12-01: ~35 fetches, all
// plain 200, empty-UA home identical to UA home, no gate page
// anywhere) — so there is no gate-solving code or host failover in
// this engine at all. hjGet only distinguishes "empty" (fetch failed)
// from "sys" (the MacCMS system-prompt page "您没有权限访问此数据").
// No backup domain is configured: none was found (web search for the
// site name + domain returned no alternate domain) — see GOAL.md.
BLOCK:/伦理|三级|强奸|乱伦|偷拍|自拍|无码|有码|福利|擦边|里番|有声|萝莉/,
BLOCK_TITLE:/伦理|强奸|乱伦|偷拍|自拍|无码|有码|福利|擦边|里番|有声|萝莉/,
isBlocked:function(s){return this.BLOCK.test(String(s||''));},
isBlockedTitle:function(s){return this.BLOCK_TITLE.test(String(s||''));},
CATS:[
{id:'new',n:'最新'},
{id:'1',n:'电影'},
{id:'2',n:'剧集'},
{id:'3',n:'动漫'},
{id:'21',n:'综艺'},
{id:'22',n:'臻彩严选'},
{id:'hot',n:'热榜'},
{id:'week',n:'追剧周表'},
],
FILTER_GROUPS:[{g:'class',n:'类型'},{g:'area',n:'地区'},{g:'lang',n:'语言'},{g:'year',n:'年份'},{g:'letter',n:'首字母'},{g:'by',n:'排序'}],
qs:function(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}return '';},
esc:function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');},
clean:function(s){
  s=String(s==null?'':s).replace(/<[^>]+>/g,' ');
  s=s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\\u0026/g,'&');
  s=s.replace(/&ldquo;/g,'\u201c').replace(/&rdquo;/g,'\u201d').replace(/&lsquo;/g,'\u2018').replace(/&rsquo;/g,'\u2019');
  s=s.replace(/&hellip;/g,'\u2026').replace(/&mdash;/g,'\u2014').replace(/&middot;/g,'\u00b7').replace(/&#39;/g,"'").replace(/&quot;/g,'"');
  return s.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
},
getVar:function(k,d){var s='';try{s=getMyVar(k,d)||'';}catch(e){}return s;},
store:function(k){var s='';try{s=getItem(k,'');}catch(e){}if(!s){return [];}try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(e){return [];}},
saveStore:function(k,a){try{setItem(k,JSON.stringify(a));}catch(e){}},
tip:function(msg){return [{title:msg,col_type:'text_center_1',url:'javascript:;'}];},
footer:function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'javascript:;'};},
// v5 small type — copied verbatim from the decrypted LZPro engine
// (workspace/your_files/量子资源-LZPro-解密-可读版.js, functions
// pill / pillSm / pushFilters total line). <font size="2"> does
// NOTHING on the phone (pill/total text same size, no literal tag
// shown): HTML font size 2 is ~ the app's default pill size. LZPro's
// real mechanism is <font size="1"> (the smallest HTML size) STACKED
// with nested <small> tags (each ~0.8x): category pills get size="1"
// + 2 <small>, sub-filter pills get size="1" + 3 <small>. The
// prefixes matter too: category pills use ““”” (U+201C U+201C U+201D
// U+201D), sub pills use ‘’‘’ (U+2018 U+2018 U+2019 U+2019). Do NOT
// "simplify" this back to size="2".
pill:function(t,active,url,kind){
  if(kind==='label'){return {title:t,col_type:'text_1',url:'javascript:;'};}
  if(kind==='sub'){return this.pillSm(t,active,url);}
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC:'#F2F3F5';
  return {title:'““””<b><font color="'+color+'"><font size="1"><small><small>'+this.esc(t)+'</small></small></font></font></b>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
pillSm:function(t,active,url){
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC2:'#F2F3F5';
  return {title:'‘‘’’<font color="'+color+'"><font size="1"><small><small><small>'+this.esc(t)+'</small></small></small></font></font>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
// Row-end '>' pill (quantum style): gray chip, marks a horizontal
// scroll row that continues off-screen (cf. 南瓜 kMoreBtn). Same
// small construction as the pills in its row.
more:function(){
  return {title:'‘‘’’<font color="#555555"><font size="1"><small><small><small>&gt;</small></small></small></font></font>',col_type:'scroll_button',url:'hiker://empty',extra:{backgroundColor:'#EDEDED'}};
},
canFilter:function(v){
  return v==='1'||v==='2'||v==='3'||v==='21'||v==='22';
},
setCat:function(v){return $('#noLoading#').lazyRule(function(vv){return $.require('csdown').Hj.toggleCat(vv);},v);},
// Category tap = expand/collapse the filter panel (kzzy v3 pattern;
// the '▲ 收起筛选' row was removed in kzzy v6 — tapping the active
// cat again is the only way to collapse). Tapping a show cat expands
// that show id's 类型/地区/语言/年份/首字母/排序 rows; other pages
// (最新/热榜/追剧周表/追剧/看过/搜索) never show filters.
toggleCat:function(v){
  var cur=this.getVar('hj_cat','')||'new';
  var open=this.getVar('hj_fopen','');
  if(this.canFilter(v)&&cur===v&&open===v){
    try{putMyVar('hj_fopen','');}catch(e){}
  }else{
    try{putMyVar('hj_cat',v);}catch(e){}
    try{putMyVar('hj_fopen',this.canFilter(v)?v:'');}catch(e){}
  }
  refreshPage(false);return 'hiker://empty';
},
setFilter:function(group,val){
  return $('#noLoading#').lazyRule(function(g,v){
    var cat='';try{cat=getMyVar('hj_cat','')||'new';}catch(e){}
    var all={};try{all=JSON.parse(getMyVar('hj_f','')||'{}');}catch(e){all={};}
    if(!all[cat]){all[cat]={class:'',area:'',lang:'',year:'',letter:'',by:''};}
    all[cat][g]=v;
    try{putMyVar('hj_f',JSON.stringify(all));}catch(e){}
    refreshPage(false);return 'hiker://empty';
  },group,val);
},
getFilters:function(cat){
  var f={class:'',area:'',lang:'',year:'',letter:'',by:''};
  try{
    var all=JSON.parse(this.getVar('hj_f','')||'{}');
    if(all&&all[cat]){for(var k in f){if(typeof all[cat][k]==='string'){f[k]=all[cat][k];}}}
  }catch(e){}
  return f;
},
filterSig:function(cat,f){return cat+'|'+(f.class||'')+'|'+(f.area||'')+'|'+(f.lang||'')+'|'+(f.year||'')+'|'+(f.letter||'')+'|'+(f.by||'');},
hash:function(s){var h=5381,i,c;for(i=0;i<String(s).length;i++){c=String(s).charCodeAt(i);h=((h<<5)+h+c)|0;}return 'h'+(h>>>0).toString(16);},
// Plain fetch: no gate on this site. Sets this._blocked ('sys' |
// 'empty' | '') so callers can show the right message instead of
// "没有片子". 'sys' = the MacCMS system-prompt page ("您没有权限访问
// 此数据") — never seen on this site, kept as a safety net.
hjGet:function(path){
  this._blocked='';
  var t='';
  try{t=fetch(this.HOST+path);}catch(e){t='';}
  if(!t){this._blocked='empty';return '';}
  if(t.indexOf('没有权限访问此数据')>=0){this._blocked='sys';return '';}
  return t;
},
// List-page poster card parser. Home / show / search / related /
// new / week cards share the shape: <a href="...detail/id/N.html"
// title="片名" class="module-poster-item module-item"> + img.lazy
// [data-original] + module-item-note (site status text) +
// module-poster-item-title. The wall desc is the site's own note
// text as-is ("更新至第22集" / "HD中字" / "4K HDR 60HZ") — never
// invented. BLOCK-filtered titles are dropped here, never shown.
parseCards:function(html){
  var items=[],seen={},parts=String(html||'').split('<a href="/index.php/vod/detail/id/');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    if(c.length>6000){c=c.slice(0,6000);}
    // Only poster cards carry class="module-poster-item module-item"
    // on this anchor; other detail links on the page (rank lists,
    // footer buttons) use different classes and are skipped here.
    if(c.indexOf('module-poster-item module-item')<0){continue;}
    var im=c.match(/^(\d+)\.html"/);
    if(!im){continue;}
    var id=im[1];
    if(seen[id]){continue;}
    var title='';
    var tm=c.match(/title="([^"]*)"/);
    if(tm){title=this.clean(tm[1]);}
    if(!title){
      var tm2=c.match(/module-poster-item-title"[^>]*>([^<]*)</);
      if(tm2){title=this.clean(tm2[1]);}
    }
    if(!title){continue;}
    var pic='';
    var pm=c.match(/data-original="([^"]+)"/);
    if(pm){pic=pm[1];}
    var note='';
    var nm=c.match(/module-item-note">([^<]*)</);
    if(nm){note=this.clean(nm[1]);}
    if(this.isBlockedTitle(title)){continue;}
    seen[id]=1;
    items.push({id:id,title:title,pic:pic,note:note});
  }
  return items;
},
// Hot-page ranked cards: <div class="module-card-item ..."> with a
// rank number, class label, module-item-note status, poster
// data-original, <strong> title, and a meta line (year/area/class).
// Used for the 热榜 wall and as the banner source (top 8 of 最近热门).
parseHotCards:function(html){
  var items=[],seen={},parts=String(html||'').split('<div class="module-card-item ');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    if(c.length>8000){c=c.slice(0,8000);}
    var im=c.match(/href="\/index\.php\/vod\/detail\/id\/(\d+)\.html"/);
    if(!im){continue;}
    var id=im[1];
    if(seen[id]){continue;}
    var title='';
    var tm=c.match(/<strong>([^<]*)<\/strong>/);
    if(tm){title=this.clean(tm[1]);}
    if(!title){continue;}
    var pic='';
    var pm=c.match(/data-original="([^"]+)"/);
    if(pm){pic=pm[1];}
    var note='';
    var nm=c.match(/module-item-note">([^<]*)</);
    if(nm){note=this.clean(nm[1]);}
    var meta='';
    var mm=c.match(/module-info-item-content">([^<]*)</);
    if(mm){meta=this.clean(mm[1]).replace(/\//g,' · ');}
    if(this.isBlockedTitle(title)){continue;}
    seen[id]=1;
    items.push({id:id,title:title,pic:pic,note:note||meta,rawNote:note});
  }
  return items;
},
// Tab pages (hot: 最近热门/近期热门; new: 今日更新/新片上线) hold
// one <div class="module-main tab-list..."> per tab, in tab order.
// tabIdx 0 = the first tab. The two tabs do NOT share one card shape:
// new's 今日更新 tab is poster cards, its 新片上线 tab is
// module-card-item cards (like hot/search), so both parsers run and
// merge by id.
parseAnyCards:function(html){
  var out=[],seen={},a=this.parseCards(html),b=this.parseHotCards(html),i;
  for(i=0;i<a.length;i++){if(!seen[a[i].id]){seen[a[i].id]=1;out.push(a[i]);}}
  for(i=0;i<b.length;i++){if(!seen[b[i].id]){seen[b[i].id]=1;out.push(b[i]);}}
  return out;
},
parseTabCards:function(html,tabIdx){
  var parts=String(html||'').split('<div class="module-main tab-list');
  var seg=parts[(tabIdx||0)+1]||'';
  return this.parseAnyCards(seg);
},
parseTabHot:function(html,tabIdx){
  var parts=String(html||'').split('<div class="module-main tab-list');
  var seg=parts[(tabIdx||0)+1]||'';
  return this.parseAnyCards(seg);
},
// Week page: one tab-list section per weekday (周一..周日, in order),
// each holding a few poster cards; cards may repeat across days, so
// dedupe by id keeping the first day. The wall desc carries the day
// prefix ("周一 · 更新至第20集").
parseWeekCards:function(html){
  var days=[],dm;
  var drx=/data-dropdown-value="(周[一二三四五六日])"/g;
  while((dm=drx.exec(html))!==null){days.push(dm[1]);}
  var parts=String(html||'').split('<div class="module-main tab-list');
  var items=[],seen={};
  for(var i=1;i<parts.length;i++){
    var day=days[i-1]||'';
    var cards=this.parseCards(parts[i]);
    for(var j=0;j<cards.length;j++){
      var c=cards[j];
      if(seen[c.id]){continue;}
      seen[c.id]=1;
      c.note=day?(day+(c.note?' · '+c.note:'')):c.note;
      items.push(c);
    }
  }
  return items;
},
// Episode-status pattern for banner badges (same idea as sd/kzzy,
// plus 期 for variety shows: 更新至20261103期 / 全12期 / 第3期).
// "HD国语版" / "4K HDR 60HZ" / "HD中字" do NOT match — no badge.
statusOf:function(note){
  var m=String(note||'').match(/全\d+集|更新至第?\d+集|更新至\d+期|第\d+(?:-\d+)?集完结|第\d+(?:-\d+)?集|全\d+期|第\d+期|正片|已完结|完结/);
  return m?m[0]:'';
},
// Pager: <div id="page"> with a 尾页 link whose href carries the
// total page number — /page/N.html for plain lists,
// /page/N/year/... for filtered lists, so the number is read out of
// the href, not assumed to sit right before ".html". No pager div at
// all = a single page. hasNext = a 下一页 link exists.
parsePager:function(html){
  var pages=1,hasNext=false;
  if(String(html||'').indexOf('id="page"')<0){return {pages:1,hasNext:false};}
  var pm=String(html).match(/href="([^"]+)"[^>]*title="尾页"/);
  if(pm){
    var nm=pm[1].match(/\/page\/(\d+)/);
    if(nm){pages=parseInt(nm[1],10)||1;}
  }
  if(/title="下一页"/.test(html)){hasNext=true;}
  return {pages:pages,hasNext:hasNext};
},
// List-page filter panel (module-class-items scroll-box rows). Rows
// are recognised by their link SHAPE, not by position (动漫 has no
// 类型 row, 臻彩严选 has only 年份/首字母/排序, so positions shift):
// 类型 row: /vod/show/class/{cls}/id/{id}.html links; 地区 row:
// /vod/show/area/{area}/id/{id}.html; 语言 row:
// /vod/show/id/{id}/lang/{lang}.html; 年份 row:
// /vod/show/id/{id}/year/{year}.html; 首字母 row:
// /vod/show/id/{id}/letter/{L}.html; 排序 row:
// /vod/show/by/{time|hits|score}/id/{id}.html. The first link of the
// 类型/地区/语言/年份/首字母 rows is 全部 (or 字母) and resets that
// group (v=''); 排序's first option 时间排序 is the default order and
// also resets (v=''). BLOCK names (incl. 萝莉) are dropped here, so
// they can never be tapped into. Class options are deduped (电影's
// 恐怖 appears twice on the site).
parseFilters:function(html){
  var out={class:[],area:[],lang:[],year:[],letter:[],by:[]};
  var boxes=String(html||'').split('<div class="module-class-items scroll-box"');
  for(var bi=1;bi<boxes.length;bi++){
    var box=boxes[bi];
    if(box.length>15000){box=box.slice(0,15000);}
    var links=[],lm;
    var lrx=/<a[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g;
    while((lm=lrx.exec(box))!==null){links.push({href:lm[1],n:this.clean(lm[2])});}
    if(!links.length){continue;}
    var kind='';
    for(var q=0;q<links.length;q++){
      var h=links[q].href;
      if(/\/vod\/show\/class\//.test(h)){kind='class';break;}
      if(/\/vod\/show\/area\//.test(h)){kind='area';break;}
      if(/\/vod\/show\/by\//.test(h)){kind='by';break;}
      if(/\/year\/\d+\.html/.test(h)){kind='year';break;}
      if(/\/lang\//.test(h)){kind='lang';break;}
      if(/\/letter\//.test(h)){kind='letter';break;}
    }
    if(!kind){continue;}
    var opts=[],seenOpt={};
    for(var i=0;i<links.length;i++){
      var L=links[i];
      if(this.isBlocked(L.n)){continue;}
      var v='';
      if(kind==='class'){
        var cm=L.href.match(/\/vod\/show\/class\/([^\/]+)\/id\/\d+\.html/);
        if(cm){try{v=decodeURIComponent(cm[1]);}catch(e){v=cm[1];}}
        else if(i===0){v='';}
        else{continue;}
      }else if(kind==='area'){
        var am=L.href.match(/\/vod\/show\/area\/([^\/]+)\/id\/\d+\.html/);
        if(am){try{v=decodeURIComponent(am[1]);}catch(e){v=am[1];}}
        else if(i===0){v='';}
        else{continue;}
      }else if(kind==='lang'){
        var gm=L.href.match(/\/lang\/([^\/"]+)\.html/);
        if(gm){try{v=decodeURIComponent(gm[1]);}catch(e){v=gm[1];}}
        else if(i===0){v='';}
        else{continue;}
      }else if(kind==='year'){
        var ym=L.href.match(/\/year\/(\d+)\.html/);
        if(ym){v=ym[1];}
        else if(i===0){v='';}
        else{continue;}
      }else if(kind==='letter'){
        var tm=L.href.match(/\/letter\/([A-Za-z0-9-]+)\.html/);
        if(tm){v=tm[1];}
        else if(i===0){v='';}
        else{continue;}
      }else if(kind==='by'){
        var bm=L.href.match(/\/vod\/show\/by\/([^\/]+)\/id\/\d+\.html/);
        if(!bm){continue;}
        if(bm[1]==='time'){v='';}
        else if(bm[1]==='hits'){v='hits';}
        else if(bm[1]==='score'){v='score';}
        else{continue;}
      }
      if(seenOpt[v]){continue;}
      seenOpt[v]=1;
      opts.push({v:v,n:L.n});
    }
    if(opts.length){out[kind]=opts;}
  }
  return out;
},
// Combined-filter URL, all forms verified live 200 with changed
// content 2026-12-01: area/by/class go BEFORE id, page right AFTER
// id, year after page, lang then letter last:
//   /vod/show/[area/{a}/][by/{by}/][class/{c}/]id/{id}[/page/{N}]
//   [/year/{y}][/lang/{l}][/letter/{L}].html
buildShowPath:function(id,page,flt){
  var p='/index.php/vod/show/';
  if(flt&&flt.area){p+='area/'+encodeURIComponent(flt.area)+'/';}
  if(flt&&flt.by){p+='by/'+flt.by+'/';}
  if(flt&&flt.class){p+='class/'+encodeURIComponent(flt.class)+'/';}
  p+='id/'+id;
  if(page&&page>1){p+='/page/'+page;}
  if(flt&&flt.year){p+='/year/'+flt.year;}
  if(flt&&flt.lang){p+='/lang/'+encodeURIComponent(flt.lang);}
  if(flt&&flt.letter){p+='/letter/'+flt.letter;}
  return p+'.html';
},
listFor:function(catId,page,flt){
  if(catId==='new'){
    var html=this.hjGet('/index.php/label/new.html');
    if(!html){return {blocked:this._blocked||'empty',items:[],total:0,limit:40};}
    var items=this.parseTabCards(html,0);
    var slides=[];
    var hotHtml=this.hjGet('/index.php/label/hot.html');
    if(hotHtml){slides=this.parseTabHot(hotHtml,0);}
    return {items:items,total:items.length,limit:40,pages:1,slides:slides};
  }
  if(catId==='hot'){
    var html2=this.hjGet('/index.php/label/hot.html');
    if(!html2){return {blocked:this._blocked||'empty',items:[],total:0,limit:40};}
    var items2=this.parseTabHot(html2,0);
    return {items:items2,total:items2.length,limit:40,pages:1};
  }
  if(catId==='week'){
    var html3=this.hjGet('/index.php/label/week.html');
    if(!html3){return {blocked:this._blocked||'empty',items:[],total:0,limit:40};}
    var items3=this.parseWeekCards(html3);
    return {items:items3,total:items3.length,limit:40,pages:1};
  }
  if(!flt){flt=this.getFilters(catId);}
  var path=this.buildShowPath(catId,page,flt);
  var html4=this.hjGet(path);
  if(!html4){return {blocked:this._blocked||'empty',items:[],total:0,limit:40};}
  var items4=this.parseCards(html4);
  var pg=this.parsePager(html4);
  return {items:items4,total:items4.length,limit:40,pages:pg.pages,hasNext:pg.hasNext,filters:this.parseFilters(html4)};
},
// Total line (quantum style): "共约 N 部 · 按更新时间".
// The list page carries NO exact total — only the 尾页 page count —
// so N is pages x 40 and labelled 约 (the last page is partial, so
// it reads high). Unlike kzzy, the hj pager IS trustworthy even for
// a single filter (verified live: area=大陆 single filter, 尾页=31;
// year=2025, 尾页=39; class+year, 尾页=8), so the estimate is shown
// for any filter count. A single page (no pager div) shows the exact
// shown count.
totalLine:function(f,pages,shown,hasPager){
  var parts=[];
  if(f.class){parts.push(f.class);}
  if(f.area){parts.push(f.area);}
  if(f.lang){parts.push(f.lang);}
  if(f.year){parts.push(f.year);}
  if(f.letter){parts.push(f.letter);}
  if(f.by==='hits'){parts.push('人气排序');}
  if(f.by==='score'){parts.push('评分排序');}
  var sel=parts.length?(' · 已选：'+parts.join(' / ')):'';
  if(hasPager&&pages&&pages>0){
    return '共约 '+(pages*40)+' 部 · 按更新时间'+sel;
  }
  return '共 '+shown+' 部 · 按更新时间'+sel;
},
// Small gray text for the total line — LZPro's own construction
// (pushFilters): ‘’‘’ prefix + <small> + <font color>. Same reason
// as the pills: <font size="2"> alone was a no-op on the phone.
totalText:function(s){return '‘‘’’<small><font color=#999999>'+this.esc(s)+'</font></small>';},
// Server-side filter rows (list pages, page 1 only, expanded):
// 类型/地区/语言/年份/首字母/排序. Options come from the fetched
// page's own filter panel; the active option gets the cyan sub-pill.
// Quantum style: each row is a single-line horizontal scroll row —
// pills + '>' + blank_block; no '类型/地区/…' text labels, the rows
// start straight at '全部…' like the site's own panel.
pushFilterRows:function(d,cat,flt,panels){
  if(!this.canFilter(cat)){return;}
  var groups=this.FILTER_GROUPS;
  for(var gi=0;gi<groups.length;gi++){
    var g=groups[gi],opts=panels[g.g]||[];
    if(!opts.length){continue;}
    for(var oi=0;oi<opts.length;oi++){
      var o=opts[oi];
      var act=(flt[g.g]||'')===o.v;
      d.push(this.pill(o.n,act,act?'hiker://empty':this.setFilter(g.g,o.v),'sub'));
    }
    d.push(this.more());
    d.push({col_type:'blank_block'});
  }
},
// Pan name by LINK DOMAIN (not by the site's down-src group label —
// the label can mislabel: a CAIYUN group held a quark link; the link
// is the truth): pan.quark.cn→夸克、drive.uc.cn→UC、
// pan.baidu.com→百度、alipan.com→阿里、pan.xunlei.com→迅雷、
// cloud.189.cn→天翼、guangyapan.com→光鸭、123pan/123684→123、
// 115→115、yun.139.com→移动、lanzou→蓝奏.
panName:function(url){
  url=String(url||'');
  if(url.indexOf('pan.quark.cn')>=0){return '夸克';}
  if(url.indexOf('drive.uc.cn')>=0){return 'UC';}
  if(url.indexOf('pan.baidu.com')>=0){return '百度';}
  if(url.indexOf('alipan.com')>=0||url.indexOf('aliyundrive')>=0){return '阿里';}
  if(url.indexOf('pan.xunlei.com')>=0){return '迅雷';}
  if(url.indexOf('cloud.189.cn')>=0){return '天翼';}
  if(url.indexOf('guangyapan.com')>=0){return '光鸭';}
  if(url.indexOf('123pan')>=0||url.indexOf('123684.com')>=0){return '123';}
  if(url.indexOf('115.com')>=0||url.indexOf('115cdn.com')>=0){return '115';}
  if(url.indexOf('yun.139.com')>=0){return '移动';}
  if(url.indexOf('lanzou')>=0){return '蓝奏';}
  return '网盘';
},
// Resource rows: the detail page's .down-wrap holds several
// .down-src groups, each followed by .down-card cards. Card:
// <span class="down-card-name">第1集</span> + <a class="down-card-url"
// href="链接"> — every row says 第1集 even for a 24-episode drama,
// because the link is a folder; the title is shown as-is, never
// rewritten. The code only ever lives inside the link itself (baidu
// ?pwd=xxxx); the page has no standalone code field (the only
// "提取码" hit in all 9 samples is a JS comment). Encrypted cards
// (<div class="down-card down-card-enc">) have NO url: their name is
// the pan name (移动云盘), a "已加密" lock, and a ydyp_<96 hex>
// token as the copy text — shown as-is with enc:true, no jump.
parseResources:function(html){
  var out=[];
  var si=String(html||'').indexOf('down-wrap');
  if(si<0){return out;}
  var seg=html.slice(si,si+60000);
  var ei=seg.indexOf('相关推荐');
  if(ei>0){seg=seg.slice(0,ei);}
  var parts=seg.split('<div class="down-card');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    if(c.length>4000){c=c.slice(0,4000);}
    var enc=c.indexOf('down-card-enc')>=0||c.indexOf('down-card-url-enc')>=0;
    var nm=c.match(/down-card-name"[^>]*>([^<]*)<\/span>/);
    var name=nm?this.clean(nm[1]):'';
    if(enc){
      var tm=c.match(/down-card-url-enc">([^<]+)<\/span>/);
      var token=tm?this.clean(tm[1]):'';
      if(!token){continue;}
      out.push({title:name||'移动云盘',url:'',code:'',pan:'移动',enc:true,token:token});
      continue;
    }
    var um=c.match(/<a class="down-card-url" href="([^"]+)"/);
    if(!um){continue;}
    var u=um[1];
    if(u.indexOf('http')!==0){continue;}
    var code='';
    var cm=u.match(/[?&](?:pwd|password)=([A-Za-z0-9]+)/);
    if(cm){code=cm[1];}
    out.push({title:name||'第1集',url:u,code:code,pan:this.panName(u),enc:false,token:''});
  }
  return out;
},
// Pan groups in first-appearance order (the site's own row order),
// rows inside each group in site order.
groupPan:function(items){
  var groups={},ord=[],i;
  for(i=0;i<items.length;i++){
    var k=items[i].pan||'网盘';
    if(!groups[k]){groups[k]=[];ord.push(k);}
    groups[k].push(items[i]);
  }
  var out=[];
  for(i=0;i<ord.length;i++){out.push({name:ord[i],items:groups[ord[i]]});}
  return out;
},
// Related films: the 相关推荐 module's own cards (module-poster-item),
// minus this title, capped at 12.
parseRelated:function(html,selfId){
  var out=[];
  var hi=String(html||'').indexOf('相关推荐</h2>');
  if(hi<0){return out;}
  var seg=html.slice(hi,hi+30000);
  var items=this.parseCards(seg);
  for(var i=0;i<items.length&&out.length<12;i++){
    if(String(items[i].id)===String(selfId)){continue;}
    out.push(items[i]);
  }
  return out;
},
// Same as the site's appendCode (kzzy detail.js): put the extraction
// code into the share URL when it is not already there.
appendCode:function(url,code){
  url=String(url||'');code=String(code||'');
  if(!code){return url;}
  if(/[?&](pwd|password)=/.test(url)){return url;}
  return url+(url.indexOf('?')>=0?'&':'?')+'pwd='+encodeURIComponent(code);
},
// Jump to the matching pan rule (copied from 库库光影 v2-v9 / 闪电优
// 汐 v1, same address forms from the rule files the user sent —
// nothing invented). Domain-based: aliyundrive/alipan -> 云盘君.简,
// pan.quark.cn / drive.uc.cn -> Quark.简, pan.baidu.com -> 百度云盘,
// pan.xunlei.com -> 迅雷, cloud.189.cn -> 天翼网盘, guangyapan.com
// -> 光鸭云盘 (diaoyong entry; the code rides inside the URL as
// ?code= — the 光鸭云盘 rule's parseShareUrl only reads ?code=,
// ?pwd= is NOT recognised), 115.com/115cdn.com/anxia.com -> 115.简
// (115Share page, code rides in the sc text as ?pwd=),
// yun.139.com -> 移动云盘 (diaoyong page, code appended as
// ' 提取码:<code>'), 123pan / 123684.com -> 123云盘 (diaoyong page;
// *.share.123pan.cn/123pan/<key> links are normalised to the rule's
// own canonical https://www.123pan.com/s/<key> form; a bare 123pan.cn
// form the rule's parser cannot read returns null). Anything else
// returns null (browser row only, never invent a rule address).
// NOTE: only 夸克/UC/百度 have ever been seen on this site (9 detail
// samples); the other branches are copied verbatim from kzzy/sd and
// untested against hj links — the phone test must confirm them if
// such a share ever shows up here.
jumpInfo:function(url,code){
  url=String(url||'');code=String(code||'');
  if(url.indexOf('aliyundrive.com')>=0||url.indexOf('aliyundrive.net')>=0||url.indexOf('alipan.com')>=0){
    return {rule:'云盘君.简',pan:'阿里云盘',label:'🚀 跳转阿里云盘',jump:'hiker://page/aliyun?page=fypage&realurl='+encodeURIComponent(url)+'&rule=云盘君.简'};
  }
  if(url.indexOf('://pan.quark.cn')>=0){
    return {rule:'Quark.简',pan:'夸克',label:'🚀 跳转夸克网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://drive.uc.cn')>=0){
    return {rule:'Quark.简',pan:'UC',label:'🚀 跳转 UC 网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://pan.baidu.com')>=0){
    return {rule:'百度云盘',pan:'百度',label:'🚀 跳转百度云盘',jump:'hiker://page/fxlj?rule=百度云盘&realurl='+url};
  }
  if(url.indexOf('://pan.xunlei.com')>=0){
    return {rule:'迅雷',pan:'迅雷',label:'🚀 跳转迅雷云盘',jump:'hiker://page/diaoyong?rule=迅雷&page=fypage#'+url};
  }
  if(url.indexOf('guangyapan.com')>=0){
    var u=url;
    if(code&&u.indexOf('code=')<0){u=u+(u.indexOf('?')>=0?'&':'?')+'code='+encodeURIComponent(code);}
    return {rule:'光鸭云盘',pan:'光鸭',label:'🚀 跳转光鸭云盘',jump:'hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl='+encodeURIComponent(u)};
  }
  if(url.indexOf('cloud.189.cn')>=0||url.indexOf('content.21cn.com')>=0){
    return {rule:'天翼网盘',pan:'天翼',label:'🚀 跳转天翼网盘',jump:'hiker://page/diaoyong?rule=天翼网盘&realurl='+encodeURIComponent(url)};
  }
  if(url.indexOf('115.com')>=0||url.indexOf('115cdn.com')>=0||url.indexOf('anxia.com')>=0){
    return {rule:'115.简',pan:'115',label:'🚀 跳转115网盘',jump:'hiker://page/115Share?rule=115.简&page=fypage&nav='+Date.now()+'&sc='+encodeURIComponent(url)};
  }
  if(url.indexOf('yun.139.com')>=0){
    var inp=url;
    if(code){inp=inp+' 提取码:'+code;}
    return {rule:'移动云盘',pan:'移动',label:'🚀 跳转移动云盘',jump:'hiker://page/diaoyong?rule=移动云盘&page=fypage&realurl='+encodeURIComponent(inp)};
  }
  if(url.indexOf('123pan')>=0||url.indexOf('123684.com')>=0){
    var u2=url;
    var km=u2.match(/123pan\.(?:cn|com)\/123pan\/([A-Za-z0-9_-]+)/);
    if(km){
      var pwd=code;
      if(!pwd){var pm=u2.match(/[?&](?:pwd|password|code|key|密码)=([A-Za-z0-9]{4})/i);if(pm){pwd=pm[1];}}
      u2='https://www.123pan.com/s/'+km[1]+(pwd?'?pwd='+pwd:'');
    }else if(u2.indexOf('123pan.cn')>=0&&!/[?&](?:sharekey|key)=[A-Za-z0-9_-]+/i.test(u2)){
      return null;
    }
    return {rule:'123云盘',pan:'123',label:'🚀 跳转123云盘',jump:'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(u2)};
  }
  return null;
},
hasRule:function(title){
  try{return fetch('hiker://home@'+title).length>15;}catch(e){return false;}
},
detailFor:function(id,title,pic,note){
  var html=this.hjGet('/index.php/vod/detail/id/'+id+'.html');
  if(!html){return {blocked:this._blocked||'empty'};}
  var tm=html.match(/<h1>([^<]*)<\/h1>/);
  if(tm){var tt=this.clean(tm[1]);if(tt){title=tt;}}
  var badges=[],infos=[];
  // Scope the tag lookups to the module-info-tag block: the page has
  // earlier /vod/show/ links (nav + filter panel) whose values would
  // win a whole-page first match.
  var tagStart=html.indexOf('module-info-tag');
  var tagHtml=tagStart>=0?html.slice(tagStart,tagStart+3000):html;
  var cls=[],cm;
  var crx=/<a[^>]*href="\/index\.php\/vod\/show\/class\/([^\/"]+)\/id\/\d+\.html"[^>]*>([^<]*)<\/a>/g;
  while((cm=crx.exec(tagHtml))!==null){var cn=this.clean(cm[2]);if(cn&&cls.indexOf(cn)<0){cls.push(cn);}}
  var yearM=tagHtml.match(/<a[^>]*href="\/index\.php\/vod\/show\/id\/\d+\/year\/(\d+)\.html"[^>]*>([^<]*)<\/a>/);
  var year=yearM?this.clean(yearM[2]||yearM[1]):'';
  var areaM=tagHtml.match(/<a[^>]*href="\/index\.php\/vod\/show\/area\/([^\/"]+)\/id\/\d+\.html"[^>]*>([^<]*)<\/a>/);
  var area='';
  if(areaM){area=this.clean(areaM[2]);if(!area){try{area=decodeURIComponent(areaM[1]);}catch(e){area=areaM[1];}}}
  for(var ci=0;ci<cls.length&&badges.length<4;ci++){badges.push(cls[ci]);}
  if(year&&badges.length<4){badges.push(year);}
  if(area&&badges.length<4){badges.push(area);}
  // Status: ONLY the "集数：" row (e.g. 更新至08集); movies/variety
  // have no 集数 row and use the "备注：" row instead (e.g. HD中字).
  // Do NOT take the first "更新至第XX集" in the page — the related
  // section holds other titles' notes.
  var status='';
  var sm=html.match(/集数：<\/span>\s*<div[^>]*>([^<]*)<\/div>/);
  if(!sm){sm=html.match(/备注：<\/span>\s*<div[^>]*>([^<]*)<\/div>/);}
  if(sm){status=this.clean(sm[1]);}
  if(status){infos.push(['状态',status]);}
  var dirM=html.match(/导演：<\/span>\s*<div[^>]*>([\s\S]{0,3000}?)<\/div>/);
  var director=dirM?this.clean(dirM[1]).replace(/^[\s\/]+|[\s\/]+$/g,''):'';
  if(director){infos.push(['导演',director]);}
  if(year){infos.push(['年代',year]);}
  if(area){infos.push(['地区',area]);}
  var lenM=html.match(/片长：<\/span>\s*<div[^>]*>([^<]*)<\/div>/);
  if(lenM){var ln=this.clean(lenM[1]);if(ln){infos.push(['片长',ln]);}}
  var actM=html.match(/主演：<\/span>\s*<div[^>]*>([\s\S]{0,6000}?)<\/div>/);
  var actor=actM?this.clean(actM[1]).replace(/^[\s\/]+|[\s\/]+$/g,''):'';
  // Intro: module-info-introduction-content <p> is the full text.
  var intro='';
  var im=html.match(/module-info-introduction-content">\s*<p>([\s\S]*?)<\/p>/);
  if(im){intro=this.clean(im[1]);}
  if(!pic){
    var pm=html.match(/data-original="([^"]+)"/);
    if(pm){pic=pm[1];}
  }
  var res=this.parseResources(html);
  var related=this.parseRelated(html,id);
  return {title:title,pic:pic,note:note,badges:badges,infos:infos,actor:actor,intro:intro,status:status,res:res,related:related};
},
searchFor:function(kw,page){
  var q=encodeURIComponent(kw);
  var path=(!page||page<=1)?'/index.php/vod/search/wd/'+q+'.html':'/index.php/vod/search/page/'+page+'/wd/'+q+'.html';
  var html=this.hjGet(path);
  if(!html){return {blocked:this._blocked||'empty',items:[],total:0};}
  var items=this.parseAnyCards(html);
  var pg=this.parsePager(html);
  return {items:items,total:items.length,pages:pg.pages,hasNext:pg.hasNext};
},
detailUrl:function(id,title,pic,note){
  return 'hiker://empty?page=fypage&id='+encodeURIComponent(id||'')+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'&note='+encodeURIComponent(note||'')+'&site=hj#noHistory#@rule=js:$.require("csdown").detail("hj")';
},
resUrl:function(id,idx,title,pic){
  return 'hiker://empty?page=fypage&id='+encodeURIComponent(id||'')+'&idx='+idx+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'#noHistory#@rule=js:$.require("csdown").resPage("hj")';
},
detailPageUrl:function(id){return this.HOST+'/index.php/vod/detail/id/'+id+'.html';},
addFav:function(it){
  var a=this.store('hj_fav');
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(it.id)){return 'hiker://empty';}}
  a.unshift(it);this.saveStore('hj_fav',a);return 'hiker://empty';
},
toggleFav:function(id,title,pic,note){
  var a=this.store('hj_fav'),out=[],found=false;
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(id)){found=true;continue;}out.push(a[i]);}
  if(!found){out.unshift({id:id,title:title,pic:pic,note:note});}
  this.saveStore('hj_fav',out);refreshPage(false);return 'hiker://empty';
},
recordHist:function(id,title,pic){
  var h=this.store('hj_hist'),out=[];
  out.push({id:id,title:title,pic:pic||'',note:''});
  for(var i=0;i<h.length&&out.length<50;i++){if(String(h[i].id)===String(id)){continue;}out.push(h[i]);}
  this.saveStore('hj_hist',out);
},
curCat:function(){
  var c=this.getVar('hj_cat','');
  if(!c){c='new';}
  return c;
},
pushBanner:function(d,slides){
  // 咸鱼影视🐟·金牌版轮播 — copied from that rule's own tpl page
  // (~/workspace/user/files/___14_zgj7.txt, bannerCard; the same code
  // kzzy v10 / sd v1 landed verbatim, only the rule name + data
  // source differ here). 横向自动滚动条 + 圆点 + 模糊背景：two
  // blurred bg layers cross-fade to the current card's poster; the
  // track is duplicated for a seamless loop and auto-scrolls via
  // requestAnimationFrame; dots follow the card; the magnifier opens
  // search. Cards are 96x144 (STEP=106). The card click is a
  // document-level interceptor: bridge.open({rule:'影视聚合', title,
  // url}) with a location.href fallback. The .ep gold line is the
  // slide's real episode status (statusOf only sets it when the hot
  // card note matches an episode-status pattern; wall-fill cards have
  // none, so no .ep is drawn for them). The whole HTML is inlined as
  // a data: URL, no jsLoadingInject. Poster hosts need no Referer
  // (verified: with/without Referer both 200), so no
  // referrerpolicy attribute anywhere.
  var A=[];
  for(var i=0;i<slides.length&&A.length<8;i++){
    var r=slides[i];
    if(!r.pic){continue;}
    A.push({u:this.detailUrl(r.id,r.title,r.pic,r.note),n:r.title,p:r.pic,r:this.statusOf(r.rawNote||r.note)});
  }
  if(A.length<2){return;}
  var H=[];
  H.push('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>');
  H.push('*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%;overflow:hidden;background:#0b0e12;font-family:-apple-system,"PingFang SC",Roboto,sans-serif}');
  H.push('.w{position:relative;height:100%;overflow:hidden;padding-top:10px}');
  H.push('.bg{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .55s;z-index:0}');
  H.push('.bg img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(16px) brightness(.58);transform:scale(1.18)}');
  H.push('.tr{display:flex;align-items:flex-start;padding-left:12px;will-change:transform;position:relative;z-index:2}');
  H.push('.cd{width:96px;flex:0 0 auto;margin-right:10px;position:relative;text-decoration:none;display:block;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}');
  H.push('.pw{position:relative;width:96px;height:144px;border-radius:8px;overflow:hidden;background:#1a1f27;box-shadow:0 6px 16px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.28);transition:transform .12s ease}');
  H.push('.cd:active .pw{transform:scale(.955)}');
  H.push('.pw img{width:100%;height:100%;object-fit:cover;display:block}');
  H.push('.ep{position:absolute;left:0;right:0;bottom:0;padding:2px 4px 3px;background:linear-gradient(transparent,rgba(0,0,0,.75));font-size:9px;line-height:14px;color:#ffd84d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.nm{margin-top:6px;font-size:11px;line-height:15px;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.dg{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;align-items:center;z-index:3}');
  H.push('.dg i{display:block;width:5px;height:5px;margin:0 3px;border-radius:50%;background:rgba(255,255,255,.34);transition:all .25s}');
  H.push('.dg i.on{width:12px;border-radius:3px;background:#ffd84d}');
  H.push('.so{position:absolute;right:10px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}');
  H.push('</style></head><body><div class="w"><div class="bg" id="bg1"><img alt=""></div><div class="bg" id="bg2"><img alt=""></div><div class="tr" id="tr">');
  for(var i=0;i<A.length;i++){H.push('<a class="cd" data-p="'+this.esc(A[i].p)+'" data-u="'+this.esc(A[i].u)+'" href="'+this.esc(A[i].u)+'" data-t="'+this.esc(A[i].n)+'"><div class="pw"><img src="'+this.esc(A[i].p)+'" alt="" onerror="this.style.opacity=0">'+(A[i].r?'<div class="ep">'+this.esc(A[i].r)+'</div>':'')+'</div><div class="nm">'+this.esc(A[i].n)+'</div></a>');}
  H.push('</div><div class="dg" id="dg"></div><div class="so" id="so"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg></div></div><script>');
  H.push('var RN="影视聚合",TN="详情";');
  H.push('var tr=document.getElementById("tr"),dg=document.getElementById("dg"),hold=0;');
  H.push('tr.innerHTML=tr.innerHTML+tr.innerHTML;');
  H.push('function pause(){hold=Date.now()+520}document.addEventListener("touchstart",pause,true);document.addEventListener("mousedown",pause,true);');
  H.push('document.addEventListener("click",function(ev){var t=ev.target;while(t&&t.tagName!="A"){t=t.parentNode}if(!t){return}var u=t.getAttribute("data-u");if(!u){return}ev.preventDefault();ev.stopPropagation();var bu=u.replace("?page=","?rule="+encodeURIComponent(RN)+"&page=");var fr="";var ri=u.indexOf("@rule=");if(ri>=0){fr=u.substring(ri+6);}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:(t.getAttribute("data-t")||TN),url:bu,findRule:fr,group:"",col_type:"movie_3",extra:{}}));return}catch(e2){}}location.href=u;},false);');
  H.push('var soEl=document.getElementById("so");if(soEl){soEl.onclick=function(ev){if(ev&&ev.stopPropagation){ev.stopPropagation();}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:"搜索",url:"hiker://page/so?rule=影视聚合",findRule:"js:$.require(\"csdown\").soPage()",group:"",col_type:"movie_1",extra:{}}));return}catch(e2){}}location.href="hiker://page/so?rule=影视聚合";};}');
  H.push('var N='+A.length+',STEP=106,L=N*STEP,px=0,tgt=-1,ds=[];var b1=document.getElementById("bg1"),b2=document.getElementById("bg2"),bc=1,lbg="",csx=tr.getElementsByTagName("a"),U=[],sq=0;for(var k=0;k<N;k++)U.push(csx[k].getAttribute("data-p")||"");');
  H.push('function sb(k){var u=U[k];if(!u||u===lbg)return;lbg=u;sq++;var my=sq,nx=bc===1?b2:b1,od=bc===1?b1:b2,im=nx.getElementsByTagName("img")[0];im.onload=function(){if(my!==sq)return;nx.style.opacity=1;od.style.opacity=0;bc=bc===1?2:1};im.onerror=function(){if(my===sq)lbg=""};im.src=u}');
  H.push('for(var k=0;k<N;k++){var d=document.createElement("i");d.setAttribute("data-k",k);d.className=k===0?"on":"";dg.appendChild(d);ds.push(d)}');
  H.push('function rd(){tr.style.transform="translate3d(-"+px+"px,0,0)";var c=Math.round(px/STEP)%N;if(c<0)c+=N;for(var k=0;k<N;k++)ds[k].className=k===c?"on":"";sb(c)}');
  H.push('function go(k){tgt=Math.round((px-k*STEP)/L)*L+k*STEP}');
  H.push('for(var k=0;k<N;k++){ds[k].onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();go(parseInt(this.getAttribute("data-k"),10));return false}}');
  H.push('function loop(){if(Date.now()<hold){requestAnimationFrame(loop);return}if(tgt>=0){var d=tgt-px;if(Math.abs(d)<0.6){px=tgt;tgt=-1}else{px+=d*0.16}}else{px+=0.30}if(px>=L)px-=L;if(px<0)px+=L;rd();requestAnimationFrame(loop)}');
  H.push('rd();requestAnimationFrame(loop);');
  H.push('</script></body></html>');
  d.push({col_type:'x5_webview_single',url:'data:text/html;charset=utf-8,'+encodeURIComponent(H.join('')),desc:'192&&list',extra:{showProgress:false,imgLongClick:false}});
},
// Banner slides: hot top 8 first (they carry real status badges),
// then new-wall cards to fill up to 8, deduped. Grid cards have no
// status, so their badge is '' (no badge drawn).
bannerSlides:function(res){
  var slides=[];
  if(res.slides){
    for(var i=0;i<res.slides.length&&slides.length<8;i++){slides.push(res.slides[i]);}
  }
  for(var j=0;j<res.items.length&&slides.length<8;j++){
    var it=res.items[j],dup=false;
    for(var k=0;k<slides.length;k++){if(slides[k].id===it.id){dup=true;break;}}
    if(!dup){slides.push({id:it.id,title:it.title,pic:it.pic,note:'',rawNote:'',status:''});}
  }
  return slides;
},
pushTop:function(d,active){
  for(var i=0;i<this.CATS.length;i++){
    var c=this.CATS[i];
    var act=(active===c.id);
    // Every cat pill goes through toggleCat: it sets the cat, and for
    // filterable cats (show ids) it also toggles the filter panel.
    d.push(this.pill(c.n,act,this.setCat(c.id)));
  }
  d.push(this.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  d.push(this.pill('♡ 追剧',active==='fav',active==='fav'?'hiker://empty':this.setCat('fav')));
  d.push(this.pill('▶ 看过',active==='hist',active==='hist'?'hiker://empty':this.setCat('hist')));
  d.push(this.pill('🔍 搜索',false,'hiker://page/so?rule=影视聚合'));
  d.push(this.more());
  d.push({col_type:'blank_block'});
},
pushHeadCard:function(d,info){
  var acc=this.ACC,acc2=this.ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:15px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:9px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,'+acc2+',#7FE3F5)}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:10px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+this.esc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+this.esc(info.l[j][0])+'</b>'+this.esc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+this.esc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+this.esc(info.p)+'" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+this.esc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'168&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsHj,html)}});
},
// Intro expand, exactly after 量子资源 LZPro's pushIntro (decoded:
// threshold and preview are 60 chars, not the 100 the 看看鸭 rewrite
// uses). One rich_text row, the whole thing wrapped in <small> (the
// tiny font), "简介：" in #999999, text in #666666; longer than 60
// chars it shows the first 60 + '…' plus a text_center_1 toggle row
// ('‘‘’’ + <small> + ACC2 + 展开全部 ▾ / 收起 ▴, no divider line)
// whose lazyRule flips the per-title myVar and refreshes the page.
pushIntro:function(d,syn,id){
  if(!syn){return;}
  syn=this.clean(syn);
  if(!syn){return;}
  var expanded=false;
  try{expanded=getMyVar('hj_intro_'+id,'0')==='1';}catch(e){}
  var isLong=syn.length>60;
  var shown=(isLong&&!expanded)?syn.slice(0,60)+'…':syn;
  d.push({title:'<small><font color="#999999">简介：</font><font color="#666666">'+this.esc(shown)+'</font></small>',col_type:'rich_text',url:'hiker://empty'});
  if(isLong){
    d.push({title:'‘‘’’<small><font color="'+this.ACC2+'">'+(expanded?'收起 ▴':'展开全部 ▾')+'</font></small>',col_type:'text_center_1',extra:{lineVisible:false},url:$('#noLoading#').lazyRule(function(i){try{putMyVar('hj_intro_'+i,getMyVar('hj_intro_'+i,'0')==='1'?'0':'1');}catch(e){}refreshPage(false);return 'hiker://empty';},id)});
  }
},
// Poster wall (col_type movie_3_marquee, like LZPro's own cards().
// Titles stay PLAIN TEXT: 看看剧情 v3/v4 proved on the phone that the
// app never parses HTML in wall titles — <font> shows literally.
// LZPro itself uses plain titles in marquee, so the wall title size
// is the app default. The desc is the site's own note text (status /
// quality words), never invented.
wall:function(d,rows,prefix){
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    if(!r.pic||!r.title){continue;}
    d.push({title:this.esc(r.title),url:this.detailUrl(r.id,r.title,r.pic||'',r.note||''),pic:r.pic||'',desc:r.note||'',col_type:'movie_3_marquee',extra:{id:(prefix||'hj')+'_'+i,longClick:[{title:'❤ 加入追剧',js:$.toString(function(it){return $.require('csdown').Hj.addFav(it);},{id:r.id,title:r.title,pic:r.pic||'',note:r.note||''})}]}});
  }
},
home:function(){
  var d=[];
  try{
    try{setPageTitle('欢卷');}catch(e){}
    var cat=this.curCat();
    var page=1;try{page=parseInt(MY_PAGE,10)||1;}catch(e){}
    var flt=this.canFilter(cat)?this.getFilters(cat):{class:'',area:'',lang:'',year:'',letter:'',by:''};
    var fsig=this.filterSig(cat,flt);
    if(this.canFilter(cat)){
      // A filter tap refreshes this page; if the app kept the old
      // MY_PAGE, force page 1 for the new filter set. Only when a
      // previous signature exists: on the first render of a cat
      // there is nothing to compare against, so trust MY_PAGE.
      var prevSig=this.getVar('hj_fsig_'+cat,'');
      if(prevSig!==''&&prevSig!==fsig){page=1;}
      try{putMyVar('hj_fsig_'+cat,fsig);}catch(e){}
    }
    if(cat==='fav'||cat==='hist'){
      this.pushTop(d,cat);
      var list=this.store(cat==='fav'?'hj_fav':'hj_hist');
      if(!list.length){d.push({title:cat==='fav'?'追剧还是空的，长按海报或点详情里的 ♡ 追剧加入':'还没打开过资源，点详情里的网盘条目会记在这里',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,list,cat);}
      d.push(this.footer());
      try{setResult(d);}catch(e){}
      return d;
    }
    var res=this.listFor(cat,page);
    if(!res){
      this.pushTop(d,cat);
      d.push({title:'这个分类的接口没连上，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    if(res.blocked){
      this.pushTop(d,cat);
      if(res.blocked==='sys'){
        d.push({title:'站方提示没有权限访问这个分类（可能需要会员），点这里用浏览器打开',col_type:'text_1',url:'web://'+this.HOST+this.buildShowPath(cat,page,flt)});
      }else{
        d.push({title:'这个分类暂时打不开，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    var seenKey='hj_seen_'+cat+'_'+this.hash(fsig);
    var seenIds=[];
    try{var sv=this.getVar(seenKey,'');if(sv){seenIds=sv.split(',');}}catch(e){}
    if(page===1){seenIds=[];}
    var fresh=[];
    for(var fi=0;fi<res.items.length;fi++){
      var fid=String(res.items[fi].id);
      if(seenIds.indexOf(fid)<0){fresh.push(res.items[fi]);seenIds.push(fid);}
    }
    if(seenIds.length>1200){seenIds=seenIds.slice(seenIds.length-1200);}
    try{putMyVar(seenKey,seenIds.join(','));}catch(e){}
    res.items=fresh;
    var isLast=false;
    if(res.pages&&res.pages>0){isLast=(page>=res.pages);}
    else if(typeof res.hasNext!=='undefined'){isLast=!res.hasNext;}
    else{isLast=(res.items.length===0);}
    if(page===1){
      // Banner only on 最新 (quantum style — LZPro home only
      // pushBanner when channel==='new'). On list pages the carousel
      // collapses away; back on 最新 it comes back.
      if(cat==='new'&&res.items.length>=2){this.pushBanner(d,this.bannerSlides(res));}
      this.pushTop(d,cat);
      if(this.getVar('hj_fopen','')===cat){this.pushFilterRows(d,cat,flt,res.filters||{});}
      if(cat==='new'){d.push({title:this.totalText('共 '+res.total+' 部 · 今日更新'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else if(cat==='hot'){d.push({title:this.totalText('共 '+res.total+' 部 · 热榜'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else if(cat==='week'){d.push({title:this.totalText('共 '+res.total+' 部 · 追剧周表'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else{
        var tl=this.totalLine(flt,res.pages,res.items.length,res.pages>1);
        if(tl){d.push({title:this.totalText(tl),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      }
      if(!res.items.length){d.push({title:'这个分类下没有片子，换个分类试试',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,res.items,cat+'_'+page);}
      if(isLast){d.push(this.footer());}
    }else{
      if(!res.items.length){d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});}
      else{
        this.wall(d,res.items,cat+'_'+page);
        if(isLast){d.push(this.footer());}
      }
    }
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
detail:function(){
  var d=[];
  try{
    var id=this.qs('id');
    var title=this.qs('title'),pic=this.qs('pic'),note=this.qs('note');
    try{setPageTitle('');}catch(e){}
    // Reset the pan-group selection only when entering a DIFFERENT
    // title, so tapping a group pill (which refreshes this same
    // detail page) does not lose the selection.
    var curDet=String(id);
    if(this.getVar('hj_lastdet','')!==curDet){
      try{putMyVar('hj_lastdet',curDet);putMyVar('hj_pan','');}catch(e){}
    }
    d.push({col_type:'blank_block'});
    if(!id){
      d.push({title:'没找到这部片子，返回再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(id,title,pic,note);
    if(!det||det.blocked){
      if(det&&det.blocked==='sys'){
        d.push({title:'站方提示没有权限访问这部片子，点这里用浏览器打开',col_type:'text_center_1',url:'javascript:;'});
        d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(id)});
      }else{
        d.push({title:'没抓到详情，请稍后重试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    title=det.title||title;pic=det.pic||pic;note=det.note||note;
    this.pushHeadCard(d,{t:title,p:pic,b:det.badges||[],l:det.infos||[]});
    var favs=this.store('hj_fav'),isFav=false;
    for(var fi=0;fi<favs.length;fi++){if(String(favs[fi].id)===String(id)){isFav=true;break;}}
    d.push({title:isFav?'““””<small><font color="'+this.ACC+'">♥ 已追剧</font></small>':'““””<small>♡ 追剧</small>',col_type:'text_2',url:$('#noLoading#').lazyRule(function(a,b,c,e){return $.require('csdown').Hj.toggleFav(a,b,c,e);},id,title,pic,note)});
    d.push({title:'““””<small>🌐 在网站打开</small>',col_type:'text_2',url:this.detailPageUrl(id)});
    if(det.actor){d.push({title:'‘‘’’<small><font color=#888888>主演：'+this.esc(det.actor.split(/[\s,，、\/]+/).filter(function(x){return x;}).slice(0,8).join(' / '))+'</font></small>',col_type:'text_1',url:'javascript:;'});}
    this.pushIntro(d,det.intro||'',id);
    var items=det.res||[];
    if(!items.length){
      d.push({title:'‘‘’’<small>这个片子暂无网盘资源</small>',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(id)});
    }else{
      var groups=this.groupPan(items);
      var gname=this.getVar('hj_pan','');
      var gidx=0;
      for(var gi=0;gi<groups.length;gi++){if(groups[gi].name===gname){gidx=gi;break;}}
      for(var gj=0;gj<groups.length;gj++){
        var g=groups[gj];
        d.push(this.pill(g.name+'（'+g.items.length+'）',gj===gidx,gj===gidx?'hiker://empty':$('#noLoading#').lazyRule(function(vv){putMyVar('hj_pan',vv);refreshPage(false);return 'hiker://empty';},g.name),'sub'));
      }
      d.push({col_type:'line_blank'});
      // Flat index across groups, in display order — resPage resolves
      // the same way, so the index is stable between the two pages.
      var shown=groups[gidx].items;
      var baseIdx=0;
      for(var bk=0;bk<gidx;bk++){baseIdx+=groups[bk].items.length;}
      for(var pi=0;pi<shown.length;pi++){
        var it=shown[pi];
        var ptitle=it.title||'未命名资源';
        if(it.enc){ptitle=(it.title||'移动云盘')+'（已加密）';}
        var pdesc=it.pan||'网盘';
        if(it.enc){pdesc+=' · 口令见资源页';}
        else if(it.code){pdesc+=(' · 提取码 '+it.code);}
        d.push({title:'‘‘’’<small>'+this.esc(ptitle)+'</small>',desc:pdesc,col_type:'text_1',url:this.resUrl(id,baseIdx+pi,it.title,pic)});
      }
    }
    if(det.related&&det.related.length){
      d.push({title:'‘‘’’<font color="'+this.ACC+'">▍</font><small><b>相关影片</b></small>',col_type:'text_1',url:'hiker://empty'});
      this.wall(d,det.related,'rel');
    }
    d.push({title:'‘‘’’<small>本站只提供网盘资源，没有在线播放 · 点条目查看链接和提取码</small>',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'‘‘’’<small><font color=#D0D0D0>— 到底啦 —</font></small>',col_type:'text_center_1',url:'javascript:;'});
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
resPage:function(){
  var d=[];
  try{
    var id=this.qs('id'),idx=parseInt(this.qs('idx'),10)||0;
    var title=this.qs('title'),pic=this.qs('pic');
    try{setPageTitle('');}catch(e){}
    d.push({col_type:'blank_block'});
    var detUrl=this.detailPageUrl(id);
    if(!id){
      d.push({title:'这条资源打不开了，返回详情页再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(id,title,pic,'');
    if(!det||det.blocked){
      d.push({title:'资源列表没抓到，点下面重新加载',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:detUrl});
      try{setResult(d);}catch(e){}
      return d;
    }
    var flat=[];
    var groups=this.groupPan(det.res||[]);
    for(var gi=0;gi<groups.length;gi++){for(var ii=0;ii<groups[gi].items.length;ii++){flat.push(groups[gi].items[ii]);}}
    var it=flat[idx]||null;
    if(!it&&title){
      for(var i=0;i<flat.length;i++){if(flat[i].title===title){it=flat[i];idx=i;break;}}
    }
    if(!it){
      d.push({title:'这条资源找不到了，返回详情页重新进一次',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(id,title,'','')});
      try{setResult(d);}catch(e){}
      return d;
    }
    this.recordHist(id,title,pic);
    if(it.enc){
      d.push({title:this.esc(it.title||'移动云盘')+'（已加密）',col_type:'text_1',url:'javascript:;'});
      d.push({title:'网盘：移动云盘',col_type:'text_1',url:'javascript:;'});
      d.push({title:'口令：'+it.token,col_type:'text_1',url:'javascript:;'});
      d.push({title:'这是站方加密的移动云盘口令，复制后在站方页面或移动云盘处使用，本规则无法直接打开',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(id,title,'','')});
      d.push(this.footer());
      try{setResult(d);}catch(e){}
      return d;
    }
    d.push({title:this.esc(it.title||title||'未命名资源'),col_type:'text_1',url:'javascript:;'});
    d.push({title:'网盘：'+(it.pan||'网盘'),col_type:'text_1',url:'javascript:;'});
    var full=this.appendCode(it.url,it.code);
    d.push({title:'链接：'+full,col_type:'text_1',url:'javascript:;'});
    if(it.code){d.push({title:'提取码：'+it.code,col_type:'text_1',url:'javascript:;'});}
    else{d.push({title:'无提取码',col_type:'text_1',url:'javascript:;'});}
    var ji=this.jumpInfo(full,it.code||'');
    if(ji){
      if(this.hasRule(ji.rule)){
        d.push({title:ji.label,col_type:'text_1',url:ji.jump});
      }else{
        d.push({title:'想直接跳转'+ji.pan+'，需先装'+ji.rule+'规则',col_type:'text_center_1',url:'javascript:;'});
      }
    }
    d.push({title:'🌐 打开网盘链接',col_type:'text_1',url:full});
    d.push({title:'在网盘页里打开，转存到自己的盘；提取码在上面',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(id,title,'','')});
    d.push(this.footer());
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
},
    Qw: {NAME:'Qw',
ACC:'#6C5CE7',ACC2:'#00B8D9',
HOST:'https://www.qwmkv.com',
ICON:'https://www.qwmkv.com/static/images/favicon.ico',
BLOCK:/伦理|三级|强奸|乱伦|偷拍|自拍|无码|有码|福利|擦边|里番|有声/,
isBlocked:function(s){return this.BLOCK.test(String(s||''));},
qs:function(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}return '';},
esc:function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');},
clean:function(s){
  s=String(s==null?'':s).replace(/<[^>]+>/g,' ');
  s=s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\\u0026/g,'&');
  s=s.replace(/&ldquo;/g,'\u201c').replace(/&rdquo;/g,'\u201d').replace(/&lsquo;/g,'\u2018').replace(/&rsquo;/g,'\u2019');
  s=s.replace(/&hellip;/g,'\u2026').replace(/&mdash;/g,'\u2014').replace(/&middot;/g,'\u00b7').replace(/&#39;/g,"'").replace(/&quot;/g,'"');
  return s.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
},
getVar:function(k,d){var s='';try{s=getMyVar(k,d)||'';}catch(e){}return s;},
store:function(k){var s='';try{s=getItem(k,'');}catch(e){}if(!s){return [];}try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(e){return [];}},
saveStore:function(k,a){try{setItem(k,JSON.stringify(a));}catch(e){}},
tip:function(msg){return [{title:msg,col_type:'text_center_1',url:'javascript:;'}];},
footer:function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'javascript:;'};},
pill:function(t,active,url,kind){
  if(kind==='label'){return {title:t,col_type:'text_1',url:'javascript:;'};}
  if(kind==='sub'){return this.pillSm(t,active,url);}
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC:'#F2F3F5';
  return {title:'““””<b><font color="'+color+'"><font size="1"><small><small>'+this.esc(t)+'</small></small></font></font></b>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
pillSm:function(t,active,url){
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC2:'#F2F3F5';
  return {title:'‘‘’’<font color="'+color+'"><font size="1"><small><small><small>'+this.esc(t)+'</small></small></small></font></font>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
more:function(){
  return {title:'‘‘’’<font color="#555555"><font size="1"><small><small><small>&gt;</small></small></small></font></font>',col_type:'scroll_button',url:'hiker://empty',extra:{backgroundColor:'#EDEDED'}};
},
absUrl:function(u){
  u=String(u||'');
  if(!u){return '';}
  if(u.indexOf('http://')===0||u.indexOf('https://')===0){return u;}
  if(u.charAt(0)==='/'){return this.HOST+u;}
  return this.HOST+'/'+u;
},
// Plain fetch. No gate logic: the site is Cloudflare-fronted (computer
// gets 000/403 challenge), so a challenge page is detected and reported
// as blocked='cf' instead of being parsed as a list.
qwGet:function(path){
  this._blocked='';
  var t='';
  try{t=fetch(this.HOST+path);}catch(e){t='';}
  if(!t){this._blocked='empty';return '';}
  if(t.indexOf('Just a moment')>=0||t.indexOf('challenges.cloudflare.com')>=0){this._blocked='cf';return '';}
  return t;
},
// Fetch a full URL (play page / iframe page for playVideo).
qwFetch:function(url){
  var t='';
  try{t=fetch(url);}catch(e){t='';}
  return t;
},
// Pick a poster URL from one card's HTML: lazy-load attrs first
// (data-src / data-original, single or double quotes), then plain src.
// Returns '' when the card has no usable image at all.
pickPic:function(c){
  var m=c.match(/data-src=(["'])([^"']+)\1/);
  if(m&&m[2]){return m[2];}
  m=c.match(/data-original=(["'])([^"']+)\1/);
  if(m&&m[2]){return m[2];}
  m=c.match(/<img[^>]*src=(["'])([^"']+)\1/);
  if(m&&m[2]){return m[2];}
  return '';
},
// ---- categories: parsed from the list page nav at runtime ----
// Nav (original rule selectors): .over-auto > .content dl > a, excluding
// 首页/留*. hrefs are /vt/{id}.html. Robust: anchor text may contain
// nested tags (clean the inner HTML instead of requiring pure text),
// href may be single-quoted, and the region is never cut at .pic-list
// (the nav may sit after the wall). If the .over-auto region yields
// nothing, fall back to scanning the whole page for /vt/ links.
// Category paths are exactly one segment under /vt/ ending in .html,
// so /vt/1/page/2.html pager links are never picked up as categories.
// Real pager links are /vt/<cat>-<page>.html (e.g. /vt/1-2.html):
// they are page numbers, not categories, so they are excluded too
// (and purely numeric names are dropped as a second line of defence).
// If nothing parses at all (nav JS-rendered or template changed),
// fall back to the verified real categories (Wayback snapshots
// 2024-11 / 2025-04 + the original rule all agree) so the pill row
// never comes up empty. Dedupe by href.
parseCats:function(html){
  var out=[],seen={};
  var h=String(html||'');
  var self=this;
  function scan(region){
    var rx=/<a\b[^>]*href=(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/g,m;
    while((m=rx.exec(region))!==null){
      var href=m[2];
      var name=self.clean(m[3]);
      if(!name){
        var tm=m[0].match(/title=(["'])([^"']*)\1/);
        if(tm){name=self.clean(tm[2]);}
      }
      if(!name||/首页|留/.test(name)){continue;}
      if(href.indexOf('/vt/')<0){continue;}
      var path=href;
      var hi=href.indexOf('/vt/');
      if(hi>=0){path=href.slice(hi);}
      path=path.split('#')[0].split('?')[0];
      if(!/^\/vt\/[^\/#?]+\.html$/.test(path)){continue;}
      if(/^\/vt\/\d+-\d+\.html$/.test(path)){continue;}
      if(/^\d+$/.test(name)){continue;}
      if(seen[path]){continue;}
      seen[path]=1;
      out.push({n:name,url:path});
    }
  }
  var oi=h.indexOf('over-auto');
  if(oi>=0){scan(h.slice(oi));}
  if(!out.length){scan(h);}
  if(!out.length){
    out=[
      {n:'电影',url:'/vt/1.html'},
      {n:'剧集',url:'/vt/2.html'},
      {n:'综艺',url:'/vt/3.html'},
      {n:'动漫',url:'/vt/4.html'},
      {n:'短剧',url:'/vt/30.html'},
    ];
  }
  return out;
},
// ---- sub-categories (filter rows): the list page carries 4 <dl>
// blocks — 类型 / 年代 / 地区 / 语言 — each holding /ms/ links.
// An /ms/ URL is a COMPLETE filter address (dash-separated
// position segments, e.g. /ms/1---剧情--------.html): clicking one
// jumps straight to it, no composing needed. Anchor text is already
// Chinese; a URL-encoded segment is decoded as a fallback name.
// The fetched page marks the selected option with class "current1"
// (cur). Options are BLOCK-filtered (same table as titles) and
// deduped per row. The sort row (按时间/按人气/按评分) is NOT in a
// dl block, so it is not picked up here.
// Returns [{k:'type'|'year'|'area'|'lang', label:'类型', opts:
// [{n,url,cur}]}] in page order; [] when no filter rows parse.
parseFilters:function(html){
  var rows=[],seenKeys={};
  var h=String(html||'');
  var self=this;
  var KEY={'类型':'type','年代':'year','地区':'area','语言':'lang'};
  var rx=/<dl\b[^>]*>([\s\S]*?)<\/dl>/g,m;
  while((m=rx.exec(h))!==null){
    var blk=m[1];
    var dtm=blk.match(/<dt[^>]*>([\s\S]*?)<\/dt>/);
    if(!dtm){continue;}
    var label=self.clean(dtm[1]).replace(/[:：\s]+$/,'');
    var key='';
    for(var k in KEY){if(label.indexOf(k)>=0){key=KEY[k];break;}}
    if(!key||seenKeys[key]){continue;}
    seenKeys[key]=1;
    var opts=[],seen={};
    var arx=/<a\b([^>]*)href=(["'])([^"']+)\2([^>]*)>([\s\S]*?)<\/a>/g,am;
    while((am=arx.exec(blk))!==null){
      var href=am[3];
      if(href.indexOf('/ms/')<0){continue;}
      var path=href;
      var hi=href.indexOf('/ms/');
      if(hi>=0){path=href.slice(hi);}
      path=path.split('#')[0].split('?')[0];
      if(!/^\/ms\/[^\/]+\.html$/.test(path)){continue;}
      var name=self.clean(am[5]);
      if(!name){
        // fallback: decode a Chinese segment out of the URL
        var seg=path.replace(/^\/ms\//,'').replace(/\.html$/,'');
        var parts=seg.split('-');
        for(var pi=0;pi<parts.length;pi++){
          var dc=parts[pi];
          try{dc=decodeURIComponent(parts[pi]);}catch(e){}
          if(dc&&dc!==parts[pi]&&/[\u4e00-\u9fa5]/.test(dc)){name=dc;break;}
        }
      }
      if(!name){continue;}
      if(self.isBlocked(name)){continue;}
      if(seen[path]){continue;}
      seen[path]=1;
      var cur=/current/.test(am[1]+am[4]);
      opts.push({n:name,url:path,cur:cur});
    }
    if(opts.length){rows.push({k:key,label:label,opts:opts});}
  }
  return rows;
},
// Split a /ms/ filter URL into its dash segments (after /ms/,
// before .html), URL-decoded for comparison. Returns null for
// non-/ms/ URLs.
msSeg:function(u){
  var p=String(u||'');
  var i=p.indexOf('/ms/');
  if(i<0){return null;}
  p=p.slice(i+4);
  p=p.split('#')[0].split('?')[0];
  p=p.replace(/\.html$/,'');
  var parts=p.split('-');
  for(var j=0;j<parts.length;j++){
    try{parts[j]=decodeURIComponent(parts[j]);}catch(e){}
  }
  return parts;
},
// Parent /vt/ category for a /ms/ filter address (first segment is
// the cat id, e.g. /ms/1---... -> /vt/1.html); /vt/ paths and
// 'fav' pass through unchanged. Used so the category pill stays
// highlighted while a filter is active.
parentCat:function(cat){
  var c=String(cat||'');
  var m=c.match(/^\/ms\/(\d+)/);
  if(m){return '/vt/'+m[1]+'.html';}
  return c;
},
// Filter rows (list page, page 1 only): one horizontal scroll row
// per group — small gray label inline at the head, then cyan
// sub-pills, then '>' + blank_block (Sd/Hj row construction).
// Active option, two passes per row so two pills are never
// highlighted at once: (1) URL equality, else segment equality at
// the row's dimension (the segment index where a non-base option
// differs from the row base); the base ("全部") is active when the
// current URL has no value in that dimension. (2) Only when nothing
// matched by URL/segment (e.g. a plain /vt/ category page, where no
// /ms/ option URL can match) fall back to the page's own current1
// mark (opt.cur). Tapping a pill jumps to that /ms/ address
// (setCat stores it as the current cat) and refreshes the list.
pushFilterRows:function(d,filters,curUrl){
  var rows=filters||[];
  if(!rows.length){return;}
  var curSeg=this.msSeg(curUrl);
  for(var ri=0;ri<rows.length;ri++){
    var row=rows[ri];
    var opts=row.opts||[];
    if(!opts.length){continue;}
    d.push({title:'‘‘’’<small><font color="#999999">'+this.esc(row.label)+'</font></small>',col_type:'scroll_button',url:'javascript:;',extra:{backgroundColor:'#F2F3F5'}});
    var base=null;
    for(var b0=0;b0<opts.length;b0++){if(opts[b0].n==='全部'){base=opts[b0];break;}}
    if(!base){base=opts[0];}
    var dim=-1;
    var bseg=this.msSeg(base.url);
    for(var bi=0;bi<opts.length;bi++){
      if(opts[bi]===base){continue;}
      var oseg=this.msSeg(opts[bi].url);
      if(oseg&&bseg){
        for(var si=0;si<oseg.length&&si<bseg.length;si++){
          if(oseg[si]!==bseg[si]){dim=si;break;}
        }
      }
      if(dim>=0){break;}
    }
    var acts=[],anyUrl=false;
    for(var oi=0;oi<opts.length;oi++){
      var o=opts[oi];
      var a=(o.url===curUrl);
      if(!a&&dim>=0&&curSeg){
        var oseg2=this.msSeg(o.url);
        if(oseg2&&oseg2[dim]===curSeg[dim]){a=true;}
      }
      acts.push(a);
      if(a){anyUrl=true;}
    }
    for(var oj=0;oj<opts.length;oj++){
      var o2=opts[oj];
      var act=acts[oj]||(!anyUrl&&!!o2.cur);
      d.push(this.pill(o2.n,act,act?'hiker://empty':this.setCat(o2.url),'sub'));
    }
    d.push(this.more());
    d.push({col_type:'blank_block'});
  }
},
// ---- list cards: real container is <ul class="content-list"> ----
// (verified on the live page via Wayback snapshots 2024-11 / 2025-04:
// there is NO .pic-list on the real page). Each <li> holds one movie:
// .li-img poster link (title + img) + .li-bottom h3 (title + score
// span) + .tag. The page also carries a commented-out duplicate of
// each poster block, so HTML comments are stripped first.
// Card pic: lazy-load attrs first (pickPic), then plain src.
// Items with no usable pic are dropped here (a card with pic:'' makes
// the app throw "String must not be empty"); the wall() guard is the
// second line of defence. Detail hrefs are opaque paths (stored as
// id); category links (/vt/…) are skipped. BLOCK-filtered titles/
// notes are dropped.
parseCards:function(html){
  var items=[],seen={};
  var h=String(html||'');
  var sec=h;
  var ci=h.indexOf('content-list');
  if(ci>=0){
    sec=h.slice(ci);
    var ue=sec.indexOf('</ul>');
    if(ue>=0){sec=sec.slice(0,ue);}
  }else{
    var pi=h.indexOf('pic-list');
    if(pi>=0){sec=h.slice(pi);}
  }
  sec=sec.replace(/<!--[\s\S]*?-->/g,'');
  var parts=sec.split('<li');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    var hm=c.match(/href=(["'])([^"']+)\1/);
    if(!hm){continue;}
    var href=hm[2];
    if(href.indexOf('/vt/')===0){continue;}
    var path=href;
    if(path.indexOf(this.HOST)===0){path=path.slice(this.HOST.length);}
    path=path.split('#')[0].split('?')[0];
    if(!path||seen[path]){continue;}
    var title='';
    var tm=c.match(/title=(["'])([^"']*)\1/);
    if(tm){title=this.clean(tm[2]);}
    if(!title){
      var tm2=c.match(/<a[^>]*>([^<]+)<\/a>/);
      if(tm2){title=this.clean(tm2[1]);}
    }
    if(!title){continue;}
    var pic=this.pickPic(c);
    if(!pic){continue;}
    var note='';
    var h3m=c.match(/<h3[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span>/);
    if(h3m){note=this.clean(h3m[1]);}
    if(!note){
      var bm=c.match(/bottom2[^>]*>[\s\S]*?<\/i>\s*([^<]+)/);
      if(bm){note=this.clean(bm[1]);}
    }
    if(!note){
      var sm=c.match(/<span[^>]*>([^<]+)<\/span>/);
      if(sm){note=this.clean(sm[1]);}
    }
    if(this.isBlocked(title)||this.isBlocked(note)){continue;}
    seen[path]=1;
    items.push({id:path,title:title,pic:pic,note:note});
  }
  return items;
},
// Pager: the real form is /vt/<cat>-<page>.html (e.g. /vt/1-2.html,
// /vt/1-5.html; verified on the live page via Wayback snapshots).
// Max page number from those links + a 下一页 link. The old
// /page/N.html form is still accepted as a fallback (mock fixtures).
// /ms/ filter pages page the same dash way (stem + '-<N>.html',
// e.g. /ms/1---剧情--------2.html — NOT yet verified on a real
// filtered page): when base is a /ms/ URL, only links starting with
// that stem + '-<N>.html' count, so year options (…2025.html, no
// dash before the number) are never mistaken for pages.
// No pager = 1 page.
parsePager:function(html,base){
  var pages=1,hasNext=false;
  var h=String(html||'');
  var rx=/\/vt\/\d+-(\d+)\.html/g,m;
  while((m=rx.exec(h))!==null){
    var n=parseInt(m[1],10)||1;
    if(n>pages){pages=n;}
  }
  var rx2=/\/page\/(\d+)\.html/g;
  while((m=rx2.exec(h))!==null){
    var n2=parseInt(m[1],10)||1;
    if(n2>pages){pages=n2;}
  }
  if(base&&String(base).indexOf('/ms/')===0){
    var stem=String(base).replace(/\.html$/,'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    var rx3=new RegExp(stem+'-(\\d+)\\.html','g');
    while((m=rx3.exec(h))!==null){
      var n3=parseInt(m[1],10)||1;
      if(n3>pages){pages=n3;}
    }
  }
  if(/下一页/.test(h)){hasNext=true;}
  return {pages:pages,hasNext:hasNext};
},
// List URL: page 1 is the category path itself; later pages are
// /vt/<cat>-<page>.html (real form, e.g. /vt/1.html -> /vt/1-2.html).
listUrl:function(cat,page){
  var p=String(cat||'/vt/1.html');
  if(p.charAt(0)!=='/'){p='/vt/1.html';}
  if(page>1){return p.replace(/\.html$/,'-'+page+'.html');}
  return p;
},
curCat:function(){
  var c=this.getVar('qw_cat','');
  if(!c){c='/vt/1.html';}
  return c;
},
setCat:function(v){return $('#noLoading#').lazyRule(function(vv){return $.require('csdown').Qw.toggleCat(vv);},v);},
toggleCat:function(v){
  try{putMyVar('qw_cat',v);}catch(e){}
  refreshPage(false);return 'hiker://empty';
},
listFor:function(cat,page){
  var url=this.listUrl(cat,page);
  var html=this.qwGet(url);
  if(!html){return {blocked:this._blocked||'empty',items:[],cats:[],pages:1,hasNext:false,filters:[]};}
  var cats=this.parseCats(html);
  var items=this.parseCards(html);
  var pg=this.parsePager(html,url);
  return {items:items,cats:cats,pages:pg.pages,hasNext:pg.hasNext,filters:this.parseFilters(html)};
},
detailUrl:function(id,title,pic,note){
  return 'hiker://empty?page=fypage&id='+encodeURIComponent(id||'')+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'&note='+encodeURIComponent(note||'')+'&site=qw#noHistory#@rule=js:$.require("csdown").detail("qw")';
},
detailPageUrl:function(id){return this.absUrl(id);},
// ---- detail parsing (original rule selectors) ----
// .content-rt h1 = title; .content-rt p,0..5 = 状态/主演/类型/地区/上映/评分
// (title/状态/主演 replace / with space); .img img = pic;
// .sqjj_a = intro (strip 收起).
detailFor:function(id,title,pic,note){
  var html=this.qwGet(id);
  if(!html){return {blocked:this._blocked||'empty'};}
  var t=title||'',p=pic||'';
  var hm=html.match(/<h1[^>]*>([^<]*)<\/h1>/);
  if(hm&&this.clean(hm[1])){t=this.clean(hm[1]).replace(/\//g,' ');}
  var ps=[];
  var rt=html;
  var ri=html.indexOf('content-rt');
  if(ri>=0){rt=html.slice(ri,ri+6000);}
  var rx=/<p[^>]*>([\s\S]*?)<\/p>/g,m;
  // p 文本带“状态：/主演：/类型：…”前缀（原规则原样取 whole text）；
  // 头卡 infos 是 [label, value] 对，value 再带一遍前缀会重复显示，
  // 所以先去掉第一个全角冒号前的标签（没有冒号时原样保留）。
  while((m=rx.exec(rt))!==null){ps.push(this.clean(m[1]).replace(/^[^：]*：/,''));}
  var st=ps[0]||'',actor=ps[1]||'',type=ps[2]||'',area=ps[3]||'',rel=ps[4]||'',score=ps[5]||'';
  st=st.replace(/\//g,' ');actor=actor.replace(/\//g,' ');
  if(!p){
    p=this.pickPic(html);
  }
  var intro='';
  var sm=html.match(/class="[^"]*sqjj_a[^"]*"[^>]*>([\s\S]*?)<\/(?:p|div)>/);
  if(sm){intro=this.clean(sm[1]).replace(/收起/g,'');}
  var badges=[],infos=[];
  if(st){badges.push(st);}
  if(type){badges.push(type);}
  if(actor){infos.push(['主演',actor]);}
  if(area){infos.push(['地区',area]);}
  if(rel){infos.push(['上映',rel]);}
  if(score){infos.push(['评分',score]);}
  var groups=this.parsePlayers(html);
  return {title:t,pic:p,note:note||st,badges:badges,infos:infos,actor:actor,intro:intro,groups:groups};
},
// ---- playlist parsing (replaces the old external player renderer) ----
// Generic block extractor: elements whose class contains cls, inner
// HTML. Non-greedy same-tag match; the site's blocks are flat lists,
// so this is enough.
blocksByClass:function(html,cls){
  var out=[];
  var rx=new RegExp('<([a-zA-Z0-9]+)[^>]*class="[^"]*\\b'+cls+'\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/\\1>','g');
  var m;
  while((m=rx.exec(html))!==null){out.push(m[2]);}
  return out;
},
// <option> texts inside the .py-tabs block; line names strip
// （无需安装插件）/（无插件 极速播放） (original 线路名称 rule).
parseOptions:function(html){
  var blocks=this.blocksByClass(html,'py-tabs');
  if(!blocks.length){return [];}
  var out=[],rx=/<option[^>]*>([^<]*)<\/option>/g,m;
  while((m=rx.exec(blocks[0]))!==null){
    var t=this.clean(m[1]).replace(/（无需安装插件）|（无插件 极速播放）/g,'');
    if(t){out.push(t);}
  }
  return out;
},
// <li> texts inside the idx-th .nav-tabs block.
parseNavTabs:function(html,idx){
  var blocks=this.blocksByClass(html,'nav-tabs');
  if(!blocks.length||idx>=blocks.length){return [];}
  var out=[],rx=/<li[^>]*>([\s\S]*?)<\/li>/g,m;
  while((m=rx.exec(blocks[idx]))!==null){
    var t=this.clean(m[1]);
    if(t){out.push(t);}
  }
  return out;
},
// Episode links inside one container block: <a href>text</a>.
parseEps:function(blockHtml){
  var out=[],rx=/<a[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g,m;
  while((m=rx.exec(blockHtml))!==null){
    var href=m[1],t=this.clean(m[2]);
    if(!href||!t){continue;}
    out.push({u:href,t:t});
  }
  return out;
},
// The 3 playlist groups, in original-rule order. Lines pair with
// containers by index (i-th line <-> i-th container); a group with no
// lines is dropped (original filter: non-empty line list).
// .gdt blocks come in document order (first .down-list's, then the
// second's), so group 2 takes the first N2 .gdt blocks and group 3 the
// next N3, where N2/N3 are the two nav-tabs line counts.
parsePlayers:function(html){
  var self=this;
  var groups=[];
  var lines1=this.parseOptions(html);
  var players=this.blocksByClass(html,'player');
  var cont1=players.map(function(b){return self.parseEps(b);});
  groups.push({type:'播放列表',lines:lines1,containers:cont1,play:'video'});
  var nav0=this.parseNavTabs(html,0);
  var nav1=this.parseNavTabs(html,1);
  var gdts=this.blocksByClass(html,'gdt');
  var cont2=gdts.slice(0,nav0.length).map(function(b){return self.parseEps(b);});
  var cont3=gdts.slice(nav0.length,nav0.length+nav1.length).map(function(b){return self.parseEps(b);});
  groups.push({type:'磁力播放',lines:nav0,containers:cont2,play:'pan'});
  groups.push({type:'网盘播放',lines:nav1,containers:cont3,play:'pan'});
  return groups.filter(function(g){return g.lines.length>0;});
},
// Render the 3 groups (self-contained player renderer): group header,
// line pills (active line per group in myVar qw_line_{gi}), episode
// buttons for the active line. Episode tap goes through the group's
// parser (videoLazy -> playVideo, panLazy -> playPan).
renderPlayers:function(d,groups){
  for(var gi=0;gi<groups.length;gi++){
    var g=groups[gi];
    d.push({title:'‘‘’’<font color="'+this.ACC+'">▍</font><small><b>'+this.esc(g.type)+'</b></small>',col_type:'text_1',url:'hiker://empty'});
    var cur=0;
    try{var cv=parseInt(this.getVar('qw_line_'+gi,''),10);if(!isNaN(cv)&&cv>=0&&cv<g.lines.length){cur=cv;}}catch(e){}
    for(var li=0;li<g.lines.length;li++){
      d.push(this.pill(g.lines[li],li===cur,li===cur?'hiker://empty':$('#noLoading#').lazyRule(function(a,b){try{putMyVar('qw_line_'+a,String(b));}catch(e){}refreshPage(false);return 'hiker://empty';},gi,li),'sub'));
    }
    var eps=g.containers[cur]||g.containers[0]||[];
    for(var ei=0;ei<eps.length;ei++){
      var ep=eps[ei];
      var u;
      if(g.play==='video'){
        u=$('#noLoading#').lazyRule(function(x){return $.require('csdown').Qw.playVideo(x);},ep.u);
      }else{
        u=$('#noLoading#').lazyRule(function(x){return $.require('csdown').Qw.playPan(x);},ep.u);
      }
      d.push({title:'““””<font size="1"><small><small><small>'+this.esc(ep.t)+'</small></small></small></font>',col_type:'text_2',url:u,extra:{id:'qw_ep_'+gi+'_'+ei}});
    }
  }
},
// ---- playback (original lazy page, as plain methods) ----
// videoLazy: play page -> iframe src, then url: '...' / source: "..."
// on the play page, then url: '...' / main = "..." on the iframe page;
// m3u8/mp4 only; fallback video:// + input.
playVideo:function(epUrl){
  var input=this.absUrl(epUrl);
  var html=this.qwFetch(input);
  var url='';
  var im=html.match(/<iframe[^>]*src="([^"]+)"/);
  if(im){url=this.absUrl(im[1]);}
  var m;
  m=html.match(/url:\s*'([^']+)'/);
  if(m&&/m3u8|mp4/.test(m[1])){return m[1];}
  m=html.match(/ source:\s*"([^"]+)"/);
  if(m&&/m3u8|mp4/.test(m[1])){return m[1];}
  if(url){
    var fh=this.qwFetch(url);
    m=fh.match(/url:\s*'([^']+)'/);
    if(m&&/m3u8|mp4/.test(m[1])){return m[1];}
    m=fh.match(/main\s*=\s*"([^"]+)"/);
    if(m&&/m3u8|mp4/.test(m[1])){return 'https://baidu.sd-play.com'+m[1];}
  }
  return 'video://'+input;
},
// panLazy: magnet/thunder/ed2k/bt/ftp/.torrent -> 迅雷；ali -> 云盘君.简；
// quark/uc -> Quark.简；baidu -> 百度云盘；cloud.189.cn/content.21cn.com
// -> 天翼网盘；其余 web://.
playPan:function(epUrl){
  var input=String(epUrl||'');
  if(/(xunlei|magnet:|ed2k:|bt:|ftp:|\.torrent)/.test(input)){
    return 'hiker://page/diaoyong?rule=迅雷&page=fypage#'+input;
  }
  if(/ali/.test(input)){
    return 'hiker://page/aliyun?rule=云盘君.简&page=fypage&realurl='+encodeURIComponent(input);
  }else if(/quark|uc/.test(input)){
    return 'hiker://page/quarkList?rule=Quark.简&page=fypage&realurl='+input;
  }else if(/baidu/.test(input)){
    return 'hiker://page/fxlj?rule=百度云盘&page=fypage&realurl='+input;
  }else if(/^(https?:\/\/)?(cloud\.189\.cn|content\.21cn\.com)/.test(input)){
    return 'hiker://page/diaoyong?rule=天翼网盘&realurl='+input;
  }else if(/xunlei/.test(input)){
    return 'hiker://page/diaoyong?rule=迅雷&page=fypage#'+input;
  }else{
    return 'web://'+input;
  }
},
addFav:function(it){
  var a=this.store('qw_fav');
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(it.id)){return 'hiker://empty';}}
  a.unshift(it);this.saveStore('qw_fav',a);return 'hiker://empty';
},
toggleFav:function(id,title,pic,note){
  var a=this.store('qw_fav'),out=[],found=false;
  for(var i=0;i<a.length;i++){if(String(a[i].id)===String(id)){found=true;continue;}out.push(a[i]);}
  if(!found){out.unshift({id:id,title:title,pic:pic,note:note});}
  this.saveStore('qw_fav',out);refreshPage(false);return 'hiker://empty';
},
pushTop:function(d,active,cats){
  var list=cats||[];
  for(var i=0;i<list.length;i++){
    var c=list[i];
    d.push(this.pill(c.n,active===c.url,this.setCat(c.url)));
  }
  d.push(this.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  d.push(this.pill('♡ 追剧',active==='fav',active==='fav'?'hiker://empty':this.setCat('fav')));
  d.push(this.pill('🔍 搜索',false,'hiker://page/so?rule=影视聚合'));
  d.push(this.more());
  d.push({col_type:'blank_block'});
},
pushHeadCard:function(d,info){
  var acc=this.ACC,acc2=this.ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:15px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:9px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,'+acc2+',#7FE3F5)}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:10px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+this.esc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+this.esc(info.l[j][0])+'</b>'+this.esc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+this.esc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+this.esc(info.p)+'" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+this.esc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'168&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsQw,html)}});
},
// Intro expand, same construction as the other stations, but the
// threshold is 55 chars (the original 七味 rule: 简介.substr(0, 55)),
// not the LZPro 60.
pushIntro:function(d,syn,id){
  if(!syn){return;}
  syn=this.clean(syn);
  if(!syn){return;}
  var expanded=false;
  try{expanded=getMyVar('qw_intro_'+id,'0')==='1';}catch(e){}
  var isLong=syn.length>55;
  var shown=(isLong&&!expanded)?syn.slice(0,55)+'…':syn;
  d.push({title:'<small><font color="#999999">简介：</font><font color="#666666">'+this.esc(shown)+'</font></small>',col_type:'rich_text',url:'hiker://empty'});
  if(isLong){
    d.push({title:'‘‘’’<small><font color="'+this.ACC2+'">'+(expanded?'收起 ▴':'展开全部 ▾')+'</font></small>',col_type:'text_center_1',extra:{lineVisible:false},url:$('#noLoading#').lazyRule(function(i){try{putMyVar('qw_intro_'+i,getMyVar('qw_intro_'+i,'0')==='1'?'0':'1');}catch(e){}refreshPage(false);return 'hiker://empty';},id)});
  }
},
wall:function(d,rows,prefix){
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    // Never push a card with an empty pic: the app throws
    // "java.lang.IllegalArgumentException: String must not be empty"
    // for movie_3_marquee rows with pic:''. Skipping keeps the wall
    // going (parseCards already drops pic-less items; this is the
    // second line of defence for search results / fav / history).
    // Also skip empty titles: a movie_3_marquee card with title:''
    // throws the same String must not be empty.
    if(!r.pic||!r.title){continue;}
    d.push({title:this.esc(r.title),url:this.detailUrl(r.id,r.title,r.pic||'',r.note||''),pic:r.pic||'',desc:r.note||'',col_type:'movie_3_marquee',extra:{id:(prefix||'qw')+'_'+i,longClick:[{title:'❤ 加入追剧',js:$.toString(function(it){return $.require('csdown').Qw.addFav(it);},{id:r.id,title:r.title,pic:r.pic||'',note:r.note||''})}]}});
  }
},
home:function(){
  var d=[];
  try{
    try{setPageTitle('七味');}catch(e){}
    var cat=this.curCat();
    var page=1;try{page=parseInt(MY_PAGE,10)||1;}catch(e){}
    if(cat==='fav'){
      this.pushTop(d,this.parentCat(cat),[]);
      var list=this.store('qw_fav');
      if(!list.length){d.push({title:'追剧还是空的，长按海报或点详情里的 ♡ 追剧加入',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,list,cat);}
      d.push(this.footer());
      try{setResult(d);}catch(e){}
      return d;
    }
    var res=this.listFor(cat,page);
    if(!res||res.blocked){
      this.pushTop(d,this.parentCat(cat),res?res.cats:[]);
      if(res&&res.blocked==='cf'){
        d.push({title:'七味被站方验证拦住了（Cloudflare），点这里用浏览器打开',col_type:'text_1',url:'web://'+this.HOST+this.listUrl(cat,page)});
      }else{
        d.push({title:'这个分类暂时打不开，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    var isLast=false;
    if(res.pages&&res.pages>0){isLast=(page>=res.pages);}
    else if(typeof res.hasNext!=='undefined'){isLast=!res.hasNext;}
    else{isLast=(res.items.length===0);}
    if(page===1){
      this.pushTop(d,this.parentCat(cat),res.cats||[]);
      // Sub-category filter rows (page 1 only): 类型/年代/地区/语言,
      // parsed from this page's own dl blocks; tapping a pill jumps
      // to that /ms/ address and the list re-fetches from it.
      if(res.filters&&res.filters.length){this.pushFilterRows(d,res.filters,cat);}
      if(!res.items.length){d.push({title:'这个分类下没有片子，换个分类试试',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,res.items,cat+'_'+page);}
      if(isLast){d.push(this.footer());}
    }else{
      if(!res.items.length){d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});}
      else{
        this.wall(d,res.items,cat+'_'+page);
        if(isLast){d.push(this.footer());}
      }
    }
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
detail:function(){
  var d=[];
  try{
    var id=this.qs('id');
    var title=this.qs('title'),pic=this.qs('pic'),note=this.qs('note');
    try{setPageTitle('');}catch(e){}
    d.push({col_type:'blank_block'});
    if(!id){
      d.push({title:'没找到这部片子，返回再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(id,title,pic,note);
    if(!det||det.blocked){
      if(det&&det.blocked==='cf'){
        d.push({title:'七味被站方验证拦住了（Cloudflare），点这里用浏览器打开',col_type:'text_1',url:'web://'+this.absUrl(id)});
      }else{
        d.push({title:'没抓到详情，请稍后重试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    title=det.title||title;pic=det.pic||pic;note=det.note||note;
    this.pushHeadCard(d,{t:title,p:pic,b:det.badges||[],l:det.infos||[]});
    var favs=this.store('qw_fav'),isFav=false;
    for(var fi=0;fi<favs.length;fi++){if(String(favs[fi].id)===String(id)){isFav=true;break;}}
    d.push({title:isFav?'““””<small><font color="'+this.ACC+'">♥ 已追剧</font></small>':'““””<small>♡ 追剧</small>',col_type:'text_2',url:$('#noLoading#').lazyRule(function(a,b,c,e){return $.require('csdown').Qw.toggleFav(a,b,c,e);},id,title,pic,note)});
    d.push({title:'““””<small>🌐 在网站打开</small>',col_type:'text_2',url:this.detailPageUrl(id)});
    if(det.actor){d.push({title:'‘‘’’<small><font color=#888888>主演：'+this.esc(det.actor.split(/[\s,，、\/]+/).filter(function(x){return x;}).slice(0,8).join(' / '))+'</font></small>',col_type:'text_1',url:'javascript:;'});}
    this.pushIntro(d,det.intro||'',id);
    var groups=det.groups||[];
    if(!groups.length){
      d.push({title:'‘‘’’<small>这个片子暂无播放列表</small>',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(id)});
    }else{
      this.renderPlayers(d,groups);
    }
    d.push({title:'‘‘’’<small>播放列表直接点播；磁力/网盘点条目进对应规则或浏览器</small>',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'‘‘’’<small><font color=#D0D0D0>— 到底啦 —</font></small>',col_type:'text_center_1',url:'javascript:;'});
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
searchFor:function(kw,page){
  kw=String(kw||'').trim();
  if(!kw){return {items:[],total:0,pages:1,hasNext:false};}
  page=parseInt(page,10)||1;
  var path='/vs/'+encodeURIComponent(kw)+'----------'+page+'---.html';
  var html=this.qwGet(path);
  if(!html){return {items:[],total:0,pages:1,hasNext:false,blocked:this._blocked==='cf'?'cf':'empty'};}
  // Search verification page: the original rule's searchFind checked
  // html.includes('安全验证') and then ran an external rule's yzm
  // auto-pass (its manual fallback shows a captcha image and asks the
  // user to type the code, then POSTs /index.php/ajax/verify_check?type=search).
  // This module is self-contained and cannot solve a captcha in-rule,
  // so report blocked='verify' with the browser URL instead of an
  // empty wall; the top-level search() renders the prompt + link.
  if(html.indexOf('安全验证')>=0||html.indexOf('verify/index')>=0||html.indexOf('verify_check')>=0||html.indexOf('index.php/verify')>=0){
    return {items:[],total:0,pages:1,hasNext:false,blocked:'verify',verifyUrl:this.HOST+path};
  }
  var items=[],seen={};
  var sec=html;
  var si=html.indexOf('sr_lists');
  if(si>=0){sec=html.slice(si);}
  var parts=sec.split('<li');
  for(var i=1;i<parts.length;i++){
    var c=parts[i];
    var hm=c.match(/href="([^"]+)"/);
    if(!hm){continue;}
    var href=hm[1];
    var path2=href;
    if(path2.indexOf(this.HOST)===0){path2=path2.slice(this.HOST.length);}
    path2=path2.split('#')[0].split('?')[0];
    if(!path2||seen[path2]){continue;}
    var title='';
    var tm=c.match(/<h3[^>]*>([^<]*)<\/h3>/);
    if(tm){title=this.clean(tm[1]);}
    if(!title){continue;}
    var pic=this.pickPic(c);
    var note='';
    var nm=c.match(/class="[^"]*\bint\b[^"]*"[^>]*>([^<]*)</);
    if(nm){note=this.clean(nm[1]);}
    if(this.isBlocked(title)||this.isBlocked(note)){continue;}
    seen[path2]=1;
    items.push({id:path2,title:title,pic:pic,note:note});
  }
  var pg=this.parsePager(html);
  return {items:items,total:items.length,pages:pg.pages,hasNext:pg.hasNext};
}
    },
    Yszzq: (function(){
var e={};
e.NAME='Yszzq';
e.RN='影视聚合';
e.ACC='#6C5CE7';e.ACC2='#00B8D9';
e.UA='Mozilla/5.0 (Linux; Android 10; Pixel 3) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
e.DEFPIC='https://gcore.jsdelivr.net/gh/ls125781003/lmtubiao@main/more/200.png';
e.ICO='https://gcore.jsdelivr.net/gh/ls125781003/lmtubiao@main/more/';
e.ICONS={fav:e.ICO+'14.png@Referer=',cat:e.ICO+'31.png@Referer=',ss:e.ICO+'7.png@Referer=',sw:e.ICO+'200.png@Referer=',upd:e.ICO+'277.png@Referer=',fav2:e.ICO+'63.png@Referer='};
e.HOT=['仙逆','凡人修仙传','庆余年','斗罗大陆','吞噬星空','遮天','两京十五日','长安的荔枝'];
e.FAVKEY='ysz_fav';e.CURKEY='ysz_cur';e.HISTKEY='ysz_hist';e.SHISTKEY='ysz_shist';
e.SITES=[{n:'茅台',b:'https://caiji.maotaizy.cc/api.php/provide/vod',k:'std'},{n:'如意',b:'https://cj.rycjapi.com/api.php/provide/vod',k:'stdp',alt:'https://www.ryzyw.com/api.php/provide/vod'},{n:'新芒果',b:'https://caiji.mgzyapi.com/api.php/provide/vod',k:'std',alt:'https://mgzy1.tv/api.php/provide/vod'},{n:'巨量',b:'https://api.juliang.live/api/provide/vod',k:'jl'},{n:'红牛',b:'https://www.hongniuzy2.com/api.php/provide/vod',k:'std'},{n:'光速',b:'https://api.guangsuapi.com/api.php/provide/vod',k:'std'},{n:'金鹰',b:'https://jyzyapi.com/provide/vod',k:'jy',alt:'https://jinyingzy.com/provide/vod'},{n:'新浪',b:'https://api.xinlangapi.com/xinlangapi.php/provide/vod',k:'std',alt:'http://api.xinlangapi.com/xinlangapi.php/provide/vod'},{n:'速播',b:'https://subocj.com/api.php/provide/vod',k:'std',alt:'https://suboziyuan.net/api.php/provide/vod'},{n:'豪华',b:'https://hhzyapi.com/api.php/provide/vod',k:'std',alt:'https://haohuazy.com/api.php/provide/vod'},{n:'虎牙',b:'https://www.huyaapi.com/api.php/provide/vod',k:'std',alt:'https://huyazy.com/api.php/provide/vod'},{n:'爱奇艺',b:'https://www.iqiyizyapi.com/api.php/provide/vod',k:'std',alt:'https://iqiyizy.com/api.php/provide/vod'},{n:'魔都动漫',b:'https://www.mdzyapi.com/api.php/provide/vod',k:'std',alt:'https://moduzy.com/api.php/provide/vod'},{n:'ikun',b:'https://ikunzyapi.com/api.php/provide/vod',k:'std',alt:'https://ikunzy.net/api.php/provide/vod'},{n:'吉吉',b:'http://caiji.jjzyapi.com/api.php/provide/vod',k:'std',alt:'https://jjzy.tv/api.php/provide/vod'},{n:'厂长',b:'https://api.changzhang.tv/api.php/provide/vod',k:'std',alt:'https://changzhang.tv/api.php/provide/vod'},{n:'大众',b:'https://cdn.dzzyapi.com/api.php/provide/vod',k:'std'},{n:'西瓜',b:'https://caiji.xgzyapi.com/api.php/provide/vod',k:'std',alt:'https://xiguazy.tv/api.php/provide/vod'},{n:'无水印',b:'https://api.wsyzy.net/api.php/provide/vod',k:'std',alt:'https://www.wsyzy.cc/api.php/provide/vod'},{n:'猫眼',b:'https://api.maoyanapi.top/api.php/provide/vod',k:'std',alt:'https://www.maoyanzy.com/api.php/provide/vod'},{n:'OK',b:'http://api.okzyw.net/api.php/provide/vod',k:'std',alt:'https://okzyw.cc/api.php/provide/vod'},{n:'U酷',b:'https://api.ukuapi88.com/api.php/provide/vod',k:'std'},{n:'量子',b:'https://lzizy.com/api.php/provide/vod',k:'std',alt:'https://cj.lziapi.com/api.php/provide/vod'},{n:'最大',b:'https://api.zuidapi.com/api.php/provide/vod',k:'std',alt:'https://zuidazy.co/api.php/provide/vod'},{n:'天涯影视',b:'https://tyyszyapi.com/api.php/provide/vod',k:'std',alt:'https://tyyszy.com/api.php/provide/vod'},{n:'电影天堂',b:'http://caiji.dyttzyapi.com/api.php/provide/vod',k:'std',alt:'https://dyttzy.tv/api.php/provide/vod'},{n:'百度',b:'https://api.apibdzy.com/api.php/provide/vod',k:'std',alt:'http://api.apibdzy.com/api.php/provide/vod'},{n:'鸭鸭',b:'https://cj.yayazy.net/api.php/provide/vod',k:'std',alt:'http://cj.yayazy.net/api.php/provide/vod'},{n:'牛牛',b:'https://api.niuniuzy.me/api.php/provide/vod',k:'std',alt:'http://api.niuniuzy.me/api.php/provide/vod'},{n:'360',b:'https://360zyzz.com/api.php/provide/vod',k:'std',alt:'https://360zy.com/api.php/provide/vod'},{n:'极速',b:'https://jszyapi.com/api.php/provide/vod',k:'std',alt:'https://jisuzy.com/api.php/provide/vod'},{n:'暴风',b:'https://bfzyapi.com/api.php/provide/vod',k:'std',alt:'https://bfzy2.tv/api.php/provide/vod'},{n:'非凡',b:'http://api.ffzyapi.com/api.php/provide/vod',k:'std',alt:'https://ffzy5.tv/api.php/provide/vod'},{n:'无尽',b:'https://api.wujinapi.me/api.php/provide/vod',k:'std',alt:'http://api.wujinapi.me/api.php/provide/vod'},{n:'优质',b:'https://api.yzzy-api.com/inc/apijson.php',k:'yz',alt:'https://api.yzzyapi.com/inc/apijson.php'},{n:'樱花',b:'https://yhzy.cc/api.php/provide/vod',k:'std',alt:'https://www.yhzy.cc/api.php/provide/vod'},{n:'母鸡',b:'https://mujiziyuan00.com/api.php/provide/vod',k:'std',alt:'https://mujiziyuan01.com/api.php/provide/vod'},{n:'快车',b:'https://kuaichezy.com/api.php/provide/vod',k:'std',alt:'https://www.kuaichezy.com/api.php/provide/vod'}];
e.BLOCK=['伦理','倫理','两性','写真','擦边','里番','公告','头条','资讯','三级','有声','福利','偷拍','自拍','强奸','乱伦','无码','有码'];
e.CANON_ORDER=['电影','剧集','综艺','动漫','短剧','体育'];
e.__api='';
e.g=function(k,d){var v='';try{v=getMyVar(k,'');}catch(err){v='';}return (v===null||v===undefined||v==='')?d:v;};
e.s=function(k,v){try{putMyVar(k,String(v));}catch(err){}};
e.esc=function(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};
e.clean=function(s){return String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');};
e.trim=function(s){return String(s||'').replace(/^\s+|\s+$/g,'');};
e.enc=function(u){return encodeURIComponent(String(u==null?'':u));};
e.dec=function(s){return String(s==null?'':s).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');};
e.act=function(code){return 'hiker://empty@lazyRule=.js:'+code;};
e.setLink=function(list,hard){var i='(function(){',r;for(r=0;r<list.length;r++)i+='putMyVar("'+list[r][0]+'",decodeURIComponent("'+e.enc(list[r][1])+'"));';i+='refreshPage('+(hard?'true':'false')+');return "hiker://empty"})()';return e.act(i);};
e.log=function(m){try{log('[ysz] '+m);}catch(err){}};
e.store=function(k){var s='';try{s=getMyVar(k,'');}catch(err){}if(!s){return [];}try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(err){return [];}};
e.saveStore=function(k,a){try{putMyVar(k,JSON.stringify(a));}catch(err){}};
e.tip=function(msg){return [{title:msg,col_type:'text_center_1',url:'javascript:;'}];};
e.footer=function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'javascript:;'};};
e.diag=function(label,fn){var out=[];try{var r=fn();out.push({col_type:'text_1',title:label+'：'+r,extra:{lineVisible:false}});}catch(err){out.push({col_type:'text_1',title:label+'：异常 '+String(err&&err.message?err.message:err),extra:{lineVisible:false}});}return out;};
e.pill=function(t,active,url,kind){
  if(kind==='label'){return {title:t,col_type:'text_1',url:'javascript:;'};}
  var it={title:t,col_type:'scroll_button',url:url||'hiker://empty'};
  // NOTE: home_rule scroll_button titles do NOT parse HTML -- an active
  // pill wrapped in <b><font> shows up literally (user screenshot:
  // "<b><font color="#FFFFFF">巨量</font></b>"). The purple/cyan
  // background alone marks the active pill, so the title stays plain.
  if(active){it.extra={backgroundColor:kind==='sub'?e.ACC2:e.ACC};}
  else if(kind==='tog'||kind==='sub'){it.extra={backgroundColor:'#F2F0FF'};}
  return it;
};
e.qs=function(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(err){return m[1];}}return '';};
e.param=function(n){var v='';try{v=String(MY_PARAMS&&MY_PARAMS[n]?MY_PARAMS[n]:'');}catch(err){}if(v){return v;}return e.qs(n);};
e.fenPage=function(){var p=0;try{var v=parseInt(String(MY_PAGE),10);if(v>0)p=v;}catch(err){}if(!p){try{var u=String(MY_URL||'').split('#')[0],m=u.match(/([0-9]+)$/);if(m)p=parseInt(m[1],10)||0;}catch(err){}}return p>0?p:1;};
e.curSite=function(){var i=0;try{i=parseInt(e.g('ysz_site','0'),10)||0;}catch(err){}if(i<0||i>=e.SITES.length){i=0;}return i;};
e.site=function(){return e.SITES[e.curSite()];};
e.siteName=function(si){si=parseInt(si,10);if(isNaN(si)||si<0||si>=e.SITES.length){return '';}return e.SITES[si].n;};
e.curCat=function(){return e.g('ysz_cat','');};
e.setSite=function(i){return e.setLink([['ysz_site',String(i)],['ysz_parent',''],['ysz_cat','']],1);};
e.setParent=function(canon,defId){return e.setLink([['ysz_parent',canon],['ysz_cat',String(defId)]],1);};
e.setCat=function(v){return e.setLink([['ysz_cat',String(v)]],1);};
e.setLine=function(v){return e.setLink([['ysz_line',String(v)]],1);};
e.setOrd=function(v){return e.setLink([['ysz_ord',String(v)],['ysz_seg','']],1);};
e.setSeg=function(v){return e.setLink([['ysz_seg',String(v)]],1);};
e.origin=function(b){var m=String(b||'').match(/^(https?:\/\/[^\/]+)/);return m?m[1]:'';};
e.durl=function(vid){return 'hiker://empty?page=fypage&vid='+e.enc(vid)+'#noHistory#@rule=js:$.require("csdown").detail("yszzq")';};
e.absPic=function(b,p){if(!p){return '';}if(p.indexOf('http')===0){return p;}var o=e.origin(b);if(p.charAt(0)==='/'){return o+p;}return o+'/'+p;};
e.kApi=function(url){var t='';try{t=fetch(url);}catch(err){return null;}if(!t){return null;}t=t.replace(/"vod_id":(\d{15,})/g,'"vod_id":"$1"');try{return JSON.parse(t);}catch(err){return null;}};
e.apiCall=function(si,qs){
  var st=e.SITES[si];if(!st){return null;}
  function ok(u){var j=e.kApi(u);return (j&&j.code===1)?j:null;}
  function tryBase(b,k){
    if(k==='jl'||k==='stdp'){return ok(b+'/?'+qs);}
    if(k==='yz'){return ok(b+'?'+qs);}
    var j=ok(b+'/at/josn/?'+qs);if(j){return j;}return ok(b+'/?'+qs);
  }
  var j=tryBase(st.b,st.k);
  if(j){return j;}
  if(st.alt){return tryBase(st.alt,st.k);}
  return null;
};
e.isDirect=function(u){return /\.(m3u8|mp4)(\?|#|$)/i.test(String(u||''));};
e.parseLines=function(it){
  var froms=String(it.vod_play_from||'').split('$$$');
  var urls=String(it.vod_play_url||'').split('$$$');
  var lines=[];
  for(var i=0;i<urls.length;i++){
    var parts=urls[i].split('#'),eps=[];
    for(var j=0;j<parts.length;j++){
      var p=parts[j],k=p.indexOf('$');
      if(k<0){continue;}
      var nm=p.slice(0,k),u=p.slice(k+1);
      if(!u||!e.isDirect(u)){continue;}
      eps.push({n:nm||('第'+(j+1)+'集'),u:u});
    }
    if(!eps.length){continue;}
    lines.push({name:(froms[i]||('线路'+(i+1))),eps:eps});
  }
  return lines;
};
e.listWithPics=function(si,qs){
  var j=e.apiCall(si,qs);
  if(!j||!j.list||j.list.length===undefined){return null;}
  var items=[],i;
  for(i=0;i<j.list.length;i++){
    var v=j.list[i];
    items.push({id:String(v.vod_id),title:v.vod_name||'',type:v.type_name||'',typeId:v.type_id,note:v.vod_remarks||'',pic:e.absPic(e.SITES[si].b,v.vod_pic||'')});
  }
  if(items.length){
    var ids=[];
    for(i=0;i<items.length;i++){ids.push(items[i].id);}
    var dj=e.apiCall(si,'ac=detail&ids='+ids.join(','));
    if(dj&&dj.list&&dj.list.length!==undefined){
      var pm={};
      for(i=0;i<dj.list.length;i++){pm[String(dj.list[i].vod_id)]=dj.list[i].vod_pic||'';}
      for(i=0;i<items.length;i++){if(pm[items[i].id]){items[i].pic=e.absPic(e.SITES[si].b,pm[items[i].id]);}}
    }
  }
  return {items:items,total:j.total,pagecount:j.pagecount,limit:j.limit,classes:(j.class||[])};
};

e.classifyType=function(n){
  n=String(n||'');
  for(var k=0;k<e.BLOCK.length;k++){if(n.indexOf(e.BLOCK[k])>=0){return null;}}
  var P={'电影':'电影','电影片':'电影','连续剧':'剧集','电视剧':'剧集','综艺':'综艺','综艺片':'综艺','动漫':'动漫','动漫片':'动漫','短剧':'短剧','体育':'体育','体育赛事':'体育','AI制作':'AI'};
  if(P[n]){return ['P',P[n]];}
  if(n.indexOf('短剧')>=0||n.indexOf('爽剧')>=0||n.indexOf('漫剧')>=0){return ['C','短剧'];}
  if(n.indexOf('动漫')>=0){return ['C','动漫'];}
  if(n.slice(-1)==='片'||n.indexOf('电影')>=0||n.indexOf('解说')>=0){return ['C','电影'];}
  var MB={'剧情':1,'喜剧':1,'爱情':1,'动作':1,'恐怖':1,'悬疑':1,'战争':1,'灾难':1,'科幻':1,'奇幻':1,'犯罪':1,'惊悚':1,'历史':1,'古装':1,'家庭':1,'家庭篇':1};
  if(MB[n]){return ['C','电影'];}
  if(n.indexOf('剧')>=0){return ['C','剧集'];}
  if(n.indexOf('综艺')>=0||n==='演唱会'||n==='台综'||n==='日综'||n==='韩综'||n==='港综'||n==='美综'||n==='国综'||n.indexOf('明星')>=0){return ['C','综艺'];}
  if(n.indexOf('动画')>=0||n==='儿童'||n==='儿童儿歌'||n==='国创'||n==='日漫'||n==='韩漫'||n==='美漫'){return ['C','动漫'];}
  if(n.indexOf('体育')>=0||n.indexOf('赛事')>=0){return ['C','体育'];}
  var SP={'篮球':1,'足球':1,'斯诺克':1,'NBA':1,'CBA':1,'LPL':1,'WCBA':1,'英超':1,'西甲':1,'意甲':1,'德甲':1,'法甲':1,'台球':1,'网球':1};
  if(SP[n]){return ['C','体育'];}
  if(n==='未分类'||n==='科普学习'){return null;}
  return ['C','短剧'];
};
e.buildGroups=function(classes){
  var i,c,cl,hasPid=false;
  for(i=0;i<classes.length;i++){if(classes[i].type_pid!==undefined&&classes[i].type_pid!==null){hasPid=true;break;}}
  var groups={},order=[];
  function grp(canon){if(!groups[canon]){groups[canon]={canon:canon,id:null,pname:'',children:[]};order.push(canon);}return groups[canon];}
  if(hasPid){
    var parents={},kids={};
    for(i=0;i<classes.length;i++){
      c=classes[i];
      if(String(c.type_pid)==='0'||c.type_pid===0){parents[String(c.type_id)]=c;}
      else{kids[String(c.type_pid)]=kids[String(c.type_pid)]||[];kids[String(c.type_pid)].push(c);}
    }
    for(var pid in parents){
      var p=parents[pid];cl=e.classifyType(p.type_name);
      if(!cl){continue;}
      var g=grp(cl[1]);g.id=p.type_id;g.pname=p.type_name;
      var ch=kids[pid]||[];
      for(var q=0;q<ch.length;q++){
        if(!e.classifyType(ch[q].type_name)){continue;}
        g.children.push({id:ch[q].type_id,n:ch[q].type_name});
      }
    }
    for(var pid2 in kids){
      if(parents[pid2]){continue;}
      var ch2=kids[pid2];
      for(var q2=0;q2<ch2.length;q2++){
        cl=e.classifyType(ch2[q2].type_name);
        if(!cl||cl[0]!=='C'){continue;}
        grp(cl[1]).children.push({id:ch2[q2].type_id,n:ch2[q2].type_name});
      }
    }
  }else{
    for(i=0;i<classes.length;i++){
      c=classes[i];cl=e.classifyType(c.type_name);
      if(!cl){continue;}
      var g2=grp(cl[1]);
      if(cl[0]==='P'){g2.id=c.type_id;g2.pname=c.type_name;}
      else{g2.children.push({id:c.type_id,n:c.type_name});}
    }
  }
  var out=[];
  for(i=0;i<e.CANON_ORDER.length;i++){if(groups[e.CANON_ORDER[i]]){out.push(groups[e.CANON_ORDER[i]]);}}
  for(i=0;i<order.length;i++){if(e.CANON_ORDER.indexOf(order[i])<0){out.push(groups[order[i]]);}}
  return out;
};
e.parentDef=function(si,canon,groups){
  for(var i=0;i<groups.length;i++){
    if(groups[i].canon===canon){
      if(groups[i].id!==null&&groups[i].id!==undefined){return String(groups[i].id);}
      if(groups[i].children.length){return String(groups[i].children[0].id);}
      return '';
    }
  }
  return '';
};
e.groupOf=function(groups,tid){
  tid=String(tid);
  for(var i=0;i<groups.length;i++){
    if(String(groups[i].id)===tid){return groups[i].canon;}
    for(var j=0;j<groups[i].children.length;j++){if(String(groups[i].children[j].id)===tid){return groups[i].canon;}}
  }
  return '';
};
e.card=function(it){
  return {title:it.title||'',desc:String(it.note||it.type||''),img:it.pic||e.DEFPIC,url:'hiker://empty?page=fypage&vid='+e.enc(String(it.si)+'_'+String(it.id))+'#noHistory#@rule=js:$.require("csdown").detail("yszzq")',col_type:'movie_3'};
};
e.wall=function(d,rows,si){
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    var s=(r.si!==undefined&&r.si!==null&&r.si!=='')?parseInt(r.si,10):si;
    var note=r.note||'';
    if(r.type&&note.indexOf(r.type)<0){note=(note?note+' · ':'')+r.type;}
    d.push(e.card({si:s,id:r.id,title:r.title,pic:r.pic||'',note:note}));
  }
};
e.pushSites=function(d,si){
  for(var i=0;i<e.SITES.length;i++){
    var act=(i===si);
    d.push(e.pill(e.SITES[i].n,act,act?'hiker://empty':e.setSite(i)));
  }
  d.push({col_type:'blank_block'});
};
e.pushParentRow=function(d,si,groups){
  var cur=e.g('ysz_parent','');
  d.push(e.pill('全部',!cur,!cur?'hiker://empty':e.setParent('',''),'sub'));
  for(var i=0;i<groups.length;i++){
    var g=groups[i],act=(cur===g.canon);
    d.push(e.pill(g.canon,act,act?'hiker://empty':e.setParent(g.canon,e.parentDef(si,g.canon,groups)),'sub'));
  }
  d.push({col_type:'line_blank'});
};
e.pushSubRow=function(d,si,groups){
  var cur=e.g('ysz_parent','');
  if(!cur){return;}
  var g=null;
  for(var i=0;i<groups.length;i++){if(groups[i].canon===cur){g=groups[i];break;}}
  if(!g||!g.children.length){return;}
  var curCat=e.curCat();
  if(g.id!==null&&g.id!==undefined&&g.pname&&String(curCat)===String(g.id)){
    d.push(e.pill(g.pname,true,'hiker://empty','sub'));
  }
  for(var j=0;j<g.children.length;j++){
    var c=g.children[j],act=(String(c.id)===String(curCat));
    d.push(e.pill(c.n,act,act?'hiker://empty':e.setCat(String(c.id)),'sub'));
  }
  d.push({col_type:'line_blank'});
};
e.bannerCard=function(list,si){
  list=list||[];var A=[],i;
  for(i=0;i<list.length&&i<10;i++){var o=list[i]||{};A.push({id:String(si)+'_'+String(o.id||''),n:String(o.title||''),p:String(o.pic||e.DEFPIC||''),r:String(o.note||'')});}
  if(!A.length){return null;}
  var H=[];
  H.push('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>');
  H.push('*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%;overflow:hidden;background:#0b0e12;font-family:-apple-system,"PingFang SC",Roboto,sans-serif}');
  H.push('.w{position:relative;height:100%;overflow:hidden;padding-top:10px}');
  H.push('.bg{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .55s;z-index:0}');
  H.push('.bg img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(16px) brightness(.58);transform:scale(1.18)}');
  H.push('.tr{display:flex;align-items:flex-start;padding-left:12px;will-change:transform;position:relative;z-index:2}');
  H.push('.cd{width:96px;flex:0 0 auto;margin-right:10px;position:relative;text-decoration:none;display:block;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}');
  H.push('.pw{position:relative;width:96px;height:144px;border-radius:8px;overflow:hidden;background:#1a1f27;box-shadow:0 6px 16px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.28);transition:transform .12s ease}');
  H.push('.cd:active .pw{transform:scale(.955)}');
  H.push('.pw img{width:100%;height:100%;object-fit:cover;display:block}');
  H.push('.ep{position:absolute;left:0;right:0;bottom:0;padding:2px 4px 3px;background:linear-gradient(transparent,rgba(0,0,0,.75));font-size:9px;line-height:14px;color:#ffd84d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.nm{margin-top:6px;font-size:11px;line-height:15px;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.dg{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;align-items:center;z-index:3}');
  H.push('.dg i{display:block;width:5px;height:5px;margin:0 3px;border-radius:50%;background:rgba(255,255,255,.34);transition:all .25s}');
  H.push('.dg i.on{width:12px;border-radius:3px;background:#ffd84d}');
  H.push('.so{position:absolute;right:10px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}');
  H.push('</style></head><body><div class="w"><div class="bg" id="bg1"><img alt=""></div><div class="bg" id="bg2"><img alt=""></div><div class="tr" id="tr">');
  for(i=0;i<A.length;i++){H.push('<a class="cd" data-p="'+e.esc(A[i].p)+'" data-u="'+e.esc(e.durl(A[i].id))+'" href="'+e.esc(e.durl(A[i].id))+'" data-t="'+e.esc(A[i].n)+'"><div class="pw"><img src="'+e.esc(A[i].p)+'" alt="">'+(A[i].r?'<div class="ep">'+e.esc(A[i].r)+'</div>':'')+'</div><div class="nm">'+e.esc(A[i].n)+'</div></a>');}
  H.push('</div><div class="dg" id="dg"></div><div class="so" id="so"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg></div></div><script>');
  H.push('var RN="影视聚合",TN="详情";');
  H.push('var tr=document.getElementById("tr"),dg=document.getElementById("dg"),hold=0;');
  H.push('tr.innerHTML=tr.innerHTML+tr.innerHTML;');
  H.push('function pause(){hold=Date.now()+520}document.addEventListener("touchstart",pause,true);document.addEventListener("mousedown",pause,true);');
  H.push('document.addEventListener("click",function(ev){var t=ev.target;while(t&&t.tagName!="A"){t=t.parentNode}if(!t){return}var u=t.getAttribute("data-u");if(!u){return}ev.preventDefault();ev.stopPropagation();var bu=u.replace("?page=","?rule="+encodeURIComponent(RN)+"&page=");var fr="";var ri=u.indexOf("@rule=");if(ri>=0){fr=u.substring(ri+6);}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:(t.getAttribute("data-t")||TN),url:bu,findRule:fr,group:"",col_type:"movie_3",extra:{}}));return}catch(e2){}}location.href=u;},false);');
  H.push('var soEl=document.getElementById("so");if(soEl){soEl.onclick=function(ev){if(ev&&ev.stopPropagation){ev.stopPropagation();}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:"搜索",url:"hiker://page/so?rule=影视聚合",findRule:"js:$.require(\"csdown\").soPage()",group:"",col_type:"movie_1",extra:{}}));return}catch(e2){}}location.href="hiker://page/so?rule=影视聚合";};}');
  H.push('var N='+A.length+',STEP=106,L=N*STEP,px=0,tgt=-1,ds=[];var b1=document.getElementById("bg1"),b2=document.getElementById("bg2"),bc=1,lbg="",csx=tr.getElementsByTagName("a"),U=[],sq=0;for(var k=0;k<N;k++)U.push(csx[k].getAttribute("data-p")||"");');
  H.push('function sb(k){var u=U[k];if(!u||u===lbg)return;lbg=u;sq++;var my=sq,nx=bc===1?b2:b1,od=bc===1?b1:b2,im=nx.getElementsByTagName("img")[0];im.onload=function(){if(my!==sq)return;nx.style.opacity=1;od.style.opacity=0;bc=bc===1?2:1};im.onerror=function(){if(my===sq)lbg=""};im.src=u}');
  H.push('for(var k=0;k<N;k++){var d=document.createElement("i");d.setAttribute("data-k",k);d.className=k===0?"on":"";dg.appendChild(d);ds.push(d)}');
  H.push('function rd(){tr.style.transform="translate3d(-"+px+"px,0,0)";var c=Math.round(px/STEP)%N;if(c<0)c+=N;for(var k=0;k<N;k++)ds[k].className=k===c?"on":"";sb(c)}');
  H.push('function go(k){tgt=Math.round((px-k*STEP)/L)*L+k*STEP}');
  H.push('for(var k=0;k<N;k++){ds[k].onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();go(parseInt(this.getAttribute("data-k"),10));return false}}');
  H.push('function loop(){if(Date.now()<hold){requestAnimationFrame(loop);return}if(tgt>=0){var d=tgt-px;if(Math.abs(d)<0.6){px=tgt;tgt=-1}else{px+=d*0.16}}else{px+=0.30}if(px>=L)px-=L;if(px<0)px+=L;rd();requestAnimationFrame(loop)}');
  H.push('rd();requestAnimationFrame(loop);');
  H.push('</script></body></html>');
  return {col_type:"x5_webview_single",url:"data:text/html;charset=utf-8,"+encodeURIComponent(H.join("")),desc:"192&&list",extra:{showProgress:false,imgLongClick:false}};
};

e.headCard=function(d,info){
  var acc=e.ACC,acc2=e.ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:17px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:10.5px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,'+acc2+',#7FE3F5)}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:11.5px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+e.esc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+e.esc(info.l[j][0])+'</b>'+e.esc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+e.esc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+e.esc(info.p)+'" referrerpolicy="no-referrer" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+e.esc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'200&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsYszzq,html)}});
};
e.pushIntro=function(d,text){
  if(!text){return;}
  var s=e.clean(text);
  if(s.length<=100){d.push({title:s,col_type:'text_1',url:'javascript:;'});return;}
  var open=e.g('ysz_intro','')==='1';
  if(open){
    d.push({title:s,col_type:'text_1',url:'javascript:;'});
    d.push({title:'收起',col_type:'text_2',url:e.setLink([['ysz_intro','']])});
  }else{
    d.push({title:s.slice(0,100)+'…',col_type:'text_1',url:'javascript:;'});
    d.push({title:'展开全部',col_type:'text_2',url:e.setLink([['ysz_intro','1']])});
  }
};
e.secTitle=function(t,key){
  var col=e.g('ysz_f_'+key,'1')==='0';
  var s=col?'<b><font color="#00C2A8">'+t+'</font></b> ▫ 已收起':'<b><font color="#00C2A8">'+t+'</font></b>';
  return {title:s,desc:'',img:e.ICONS.fav2,url:e.setLink([['ysz_f_'+key,col?'1':'0']]),col_type:'avatar',extra:{lineVisible:false}};
};
e.nextSiteCode=function(){
  return '(function(){var v=parseInt(getMyVar("ysz_site","0"),10)||0;v=(v+1)%'+e.SITES.length+';putMyVar("ysz_site",String(v));putMyVar("ysz_parent","");putMyVar("ysz_cat","");refreshPage(false);return "hiker://empty"})()';
};

e.homeData=function(){
  var si=e.curSite();
  var res=e.listWithPics(si,'ac=list&pg=1');
  if(!res){return {banners:[],sections:[],res:null};}
  for(var i=0;i<res.items.length;i++){res.items[i].si=si;}
  return {banners:res.items.slice(0,8),sections:[{title:'最新更新',cards:res.items.slice(0,12)}],res:res};
};
e.home=function(){
  var out=[];
  out.push(e.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  out.push({title:'收藏',col_type:'icon_5',pic_url:e.ICONS.fav,url:e.setLink([['ysz_view','fav']],1)});
  out.push({title:'分类',col_type:'icon_5',pic_url:e.ICONS.cat,url:e.setLink([['ysz_view','fen'],['ysz_cat',''],['ysz_parent','']],1)});
  out.push({title:'搜索',col_type:'icon_5',pic_url:e.ICONS.ss,url:'hiker://page/so?rule=影视聚合'});
  out.push({title:'最新',col_type:'icon_5',pic_url:e.ICONS.upd,url:e.setLink([['ysz_view','fen'],['ysz_cat',''],['ysz_parent','']],1)});
  out.push({title:'换站',col_type:'icon_5',pic_url:e.ICONS.sw,url:e.act(e.nextSiteCode())});
  var si=e.curSite();
  var hd=e.homeData(),bn=hd.banners,sec=hd.sections||[];
  if(!bn.length&&!sec.length){
    out.push({col_type:'long_text',title:'首页没取到内容：'+(e.__api||'接口无返回')+'。当前站「'+e.site().n+'」可能暂时连不上，可以点「换站」换一个，或进「诊断」看接口回执。',extra:{textSize:14}});
    out.push({col_type:'text_1',title:'换个站试试',url:e.act(e.nextSiteCode()),extra:{lineVisible:false}});
    setResult(out);return;
  }
  var bc=null;
  try{bc=e.bannerCard(bn,si);}catch(err){bc=null;}
  if(bc){out.push(bc);}
  e.pushSites(out,si);
  for(var i=0;i<sec.length;i++){
    var s=sec[i],fk='s'+i;
    out.push(e.secTitle(s.title,i,fk));
    if(e.g('ysz_f_'+fk,'1')==='0'){continue;}
    for(var j=0;j<s.cards.length;j++){out.push(e.card(s.cards[j]));}
    out.push({col_type:'text_1',title:'更多「'+s.title+'」→',url:e.setLink([['ysz_view','fen'],['ysz_cat',''],['ysz_parent','']],1),extra:{lineVisible:false}});
  }
  setResult(out);
};
e.fen=function(){
  var out=[],si=e.curSite(),pg=e.fenPage();
  // v10: 首页 chip only on pg1. It was on every page, so each page turn
  // inserted a 首页 button in the middle of the wall (Haikuo appends the
  // next page below the previous one). Way home from pg2+ is scrolling
  // back up to pg1, where the chip sits.
  if(pg===1){out.push(e.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));out.push(e.pill('◀ 首页',false,e.setLink([['ysz_view','home']],1)));}
  var c=e.param('c')||e.param('t');
  if(c){try{putMyVar('ysz_cat',c);putMyVar('ysz_view','fen');}catch(err){}}
  var cat=e.curCat();
  var qs='ac=list'+(cat?'&t='+encodeURIComponent(cat):'')+'&pg='+pg;
  var res=e.listWithPics(si,qs);
  if(!res){
    e.pushSites(out,si);
    out.push({col_type:'long_text',title:'这个站的接口没连上：'+(e.__api||'接口无返回')+'，换个站试试。',extra:{textSize:14}});
    out.push({col_type:'text_1',title:'换个站试试',url:e.act(e.nextSiteCode()),extra:{lineVisible:false}});
    setResult(out);return;
  }
  for(var i=0;i<res.items.length;i++){res.items[i].si=si;}
  var groups=e.buildGroups(res.classes||[]);
  if(pg===1){
    var par=e.g('ysz_parent','');
    if(!par&&cat){par=e.groupOf(groups,cat);if(par){e.s('ysz_parent',par);}}
    if(cat){
      var isParent=false,children=[];
      for(var gi=0;gi<groups.length;gi++){
        if(String(groups[gi].id)===String(cat)){isParent=true;children=groups[gi].children;break;}
      }
      if(isParent&&(!res.total||res.total===0)&&children.length){
        var nc=String(children[0].id);
        var res2=e.listWithPics(si,'ac=list&t='+encodeURIComponent(nc)+'&pg=1');
        if(res2&&res2.items.length){
          res=res2;cat=nc;e.s('ysz_cat',nc);
          for(var i2=0;i2<res.items.length;i2++){res.items[i2].si=si;}
        }
      }
    }
    e.pushSites(out,si);
    e.pushParentRow(out,si,groups);
    e.pushSubRow(out,si,groups);
    out.push({title:'共 '+res.total+' 部 · 按更新时间',col_type:'text_1',url:'javascript:;'});
  }
  if(!res.items.length){out.push({title:'这个分类下没有片子，换个分类试试',col_type:'text_center_1',url:'javascript:;'});}
  else{e.wall(out,res.items,si);}
  var lim=parseInt(res.limit,10)||20;
  var last=(pg>=parseInt(res.pagecount,10))||res.items.length<lim;
  if(last){out.push(e.footer());}
  setResult(out);
};
e.searchData=function(kw){
  kw=String(kw||'').trim();if(!kw){return [];}
  var si=e.curSite();
  var res=e.listWithPics(si,'ac=list&wd='+encodeURIComponent(kw)+'&pg=1');
  if(!res){e.__sd=e.__api||'搜索接口无返回';return [];}
  for(var i=0;i<res.items.length;i++){res.items[i].si=si;}
  if(!res.items.length){e.__sd='页面没有匹配项';}else{e.__sd='';}
  return res.items;
};
e.searchFor=function(kw,page){
  var L=e.searchData(kw)||[];
  var r={items:L,total:L.length,pages:1,hasNext:false};
  if(!L.length&&e.__sd){r.blocked='empty';}
  return r;
};
e.detailData=function(si,id){
  var j=e.apiCall(si,'ac=detail&ids='+encodeURIComponent(String(id)));
  var it=(j&&j.list&&j.list.length!==undefined&&j.list.length)?j.list[0]:null;
  if(!it){return null;}
  var lines=e.parseLines(it);
  return {id:String(id),name:e.trim(it.vod_name||''),pic:e.absPic(e.SITES[si].b,it.vod_pic||''),desc:e.trim(String(it.vod_content||it.vod_blurb||'')),state:e.trim(String(it.vod_remarks||'')),score:String(it.vod_score||''),typeId:it.type_id,typeName:it.type_name,actor:e.clean(it.vod_actor||''),director:e.clean(it.vod_director||''),area:String(it.vod_area||''),year:String(it.vod_year||''),lang:String(it.vod_lang||''),time:String(it.vod_time||''),lines:lines};
};
e.favCode=function(){
  return '(function(){var c={};try{c=JSON.parse(getMyVar("ysz_cur","{}"))}catch(e){}if(!c||!c.id)return "hiker://empty";var a=[];try{a=JSON.parse(getMyVar("ysz_fav","[]"))}catch(e){}var k=-1,i;for(i=0;i<a.length;i++)if(String(a[i].si)===String(c.si)&&String(a[i].id)===String(c.id))k=i;if(k>=0)a.splice(k,1);else a.unshift(c);if(a.length>300)a=a.slice(0,300);putMyVar("ysz_fav",JSON.stringify(a));refreshPage(false);return "hiker://empty"})()';
};
e.delCode=function(si,id){
  return '(function(){var si=decodeURIComponent("'+e.enc(String(si))+'"),id=decodeURIComponent("'+e.enc(String(id))+'");var a=[];try{a=JSON.parse(getMyVar("ysz_fav","[]"))}catch(e){}var b=[],i;for(i=0;i<a.length;i++)if(!(String(a[i].si)===si&&String(a[i].id)===id))b.push(a[i]);putMyVar("ysz_fav",JSON.stringify(b));refreshPage(false);return "hiker://empty"})()';
};
e.er=function(){
  var vid=e.param('vid');
  var out=[];
  if(!vid){setResult([{col_type:'long_text',title:'缺少影片 id，请从列表重新进入。'}]);return;}
  var cut=vid.indexOf('_');
  var si=parseInt(vid.slice(0,cut),10);if(isNaN(si)||si<0||si>=e.SITES.length){si=0;}
  var id=vid.slice(cut+1);
  if(e.g('ysz_cur_vid','')!==vid){
    e.s('ysz_cur_vid',vid);e.s('ysz_line','0');e.s('ysz_ord','0');e.s('ysz_seg','');e.s('ysz_intro','');
  }
  var c=e.detailData(si,id);
  if(!c){
    out.push({col_type:'long_text',title:'详情加载失败：'+(e.__api||'接口无返回')});
    out.push({col_type:'text_1',title:'重试',url:'hiker://empty?page=fypage&vid='+e.enc(vid)+'#noHistory#@rule=js:$.require("csdown").detail("yszzq")',extra:{lineVisible:false}});
    setResult(out);return;
  }
  try{putMyVar(e.CURKEY,JSON.stringify({si:si,id:String(id),name:c.name,pic:c.pic,remark:c.state||''}));}catch(err){}
  var badges=[];if(c.typeName){badges.push(c.typeName);}if(c.year){badges.push(c.year);}if(c.area){badges.push(c.area);}if(c.lang){badges.push(c.lang);}
  var infos=[];
  if(c.state){infos.push(['状态',c.state]);}
  if(c.director){infos.push(['导演',c.director]);}
  // v11: 详情信息行加地区 / 豆瓣评分 / 更新时间（完整时间，不再只截日期）。
  // 评分为 0/0.0 或空、地区为空时不显示（量子最新 20 条全是 0.0、无地区）。
  if(c.area){infos.push(['地区',c.area]);}
  if(c.score&&c.score!=='0'&&c.score!=='0.0'){infos.push(['豆瓣评分',c.score+'分']);}
  if(c.time){infos.push(['更新时间',String(c.time)]);}
  try{e.headCard(out,{t:c.name,p:c.pic,b:badges,l:infos});}
  catch(errH){out.push({col_type:'movie_1_vertical_pic_blur',title:c.name+(c.score?'  ★ '+c.score:'')+(c.state?'  '+c.state:''),desc:(c.desc||'').slice(0,28),img:(c.pic||e.DEFPIC),url:'hiker://empty',extra:{lineVisible:false}});}
  var favs=e.store(e.FAVKEY),isFav=false;
  for(var fi=0;fi<favs.length;fi++){if(String(favs[fi].si)===String(si)&&String(favs[fi].id)===String(id)){isFav=true;break;}}
  var hist=e.store(e.HISTKEY),cont=null;
  for(var hi=0;hi<hist.length;hi++){if(String(hist[hi].si)===String(si)&&String(hist[hi].id)===String(id)){cont=hist[hi];break;}}
  var lines=c.lines||[];
  try{putMyVar('ysz_lines',JSON.stringify(lines));}catch(err){}
  var lineIdx=0;try{lineIdx=parseInt(e.g('ysz_line','0'),10)||0;}catch(err){}
  if(lineIdx<0||lineIdx>=lines.length){lineIdx=0;}
  var curLine=lines[lineIdx]||{name:'',eps:[]};
  var playTitle=cont?('▶ 续看 '+cont.ep):'▶ 立即播放';
  out.push({title:isFav?'♥ 已追剧':'♡ 追剧',col_type:'text_2',url:e.act(e.favCode())});
  out.push({title:playTitle,col_type:'text_2',url:curLine.eps.length?e.playLink(vid,'1',lineIdx):'javascript:;'});
  if(c.actor){var ac=c.actor.split(/[\s,，、\/]+/).filter(function(x){return x;}).slice(0,8).join(' / ');out.push({title:'主演：'+ac,col_type:'text_1',url:'javascript:;'});}
  e.pushIntro(out,c.desc);
  if(!lines.length){
    out.push({title:'这个片子暂无直链线路',col_type:'text_center_1',url:'javascript:;'});
  }else{
    if(lines.length>1){
      for(var li=0;li<lines.length;li++){
        out.push(e.pill(lines[li].name+' ('+lines[li].eps.length+')',li===lineIdx,li===lineIdx?'hiker://empty':e.setLine(li),'sub'));
      }
      out.push({col_type:'line_blank'});
    }else{
      out.push(e.pill(lines[0].name+' ('+lines[0].eps.length+')',true,'hiker://empty','label'));
    }
    var eps=curLine.eps;
    var ord=e.g('ysz_ord','0');
    var disp=eps.slice(0);
    if(ord==='1'){disp.reverse();}
    if(eps.length===1){
      out.push({title:'▶ '+eps[0].n,col_type:'text_center_1',url:e.playLink(vid,'1',lineIdx),extra:{cls:'playlist'}});
    }else{
      out.push(e.pill('选集 · '+eps.length,false,'hiker://empty','label'));
      out.push(e.pill(ord==='1'?'⇅ 倒序':'⇅ 正序',false,e.setOrd(ord==='1'?'0':'1'),'tog'));
      var SEG=60,segs=Math.ceil(disp.length/SEG),seg=0;
      try{seg=parseInt(e.g('ysz_seg','0'),10)||0;}catch(err){}
      if(seg<0||seg>=segs){seg=ord==='1'?segs-1:0;}
      if(segs>1){
        for(var sg=0;sg<segs;sg++){
          var a=sg*SEG+1,b=Math.min((sg+1)*SEG,disp.length);
          out.push(e.pill('第'+a+'-'+b+'集',sg===seg,sg===seg?'hiker://empty':e.setSeg(sg),'sub'));
        }
        out.push({col_type:'line_blank'});
      }
      var segEps=disp.slice(seg*SEG,(seg+1)*SEG);
      var col=segEps.length<=30?'text_2':segEps.length<=60?'text_3':'text_4';
      for(var ei=0;ei<segEps.length;ei++){
        var ep=segEps[ei];
        var origIdx=eps.indexOf(ep);
        out.push({title:ep.n,col_type:col,url:e.playLink(vid,String(origIdx+1),lineIdx)});
      }
    }
  }
  if(c.typeId){
    var rj=e.listWithPics(si,'ac=list&t='+c.typeId+'&pg=1');
    if(rj&&rj.items.length){
      var rel=[];
      for(var ri=0;ri<rj.items.length&&rel.length<6;ri++){if(String(rj.items[ri].id)!==String(id)){rj.items[ri].si=si;rel.push(rj.items[ri]);}}
      if(rel.length){
        out.push(e.pill('▍同类新片 '+(c.typeName||''),false,'hiker://empty','label'));
        e.wall(out,rel,si);
      }
    }
  }
  out.push({title:'剧中广告均为资源站自带，请勿相信<br>放不了、卡顿就换条线路',col_type:'text_center_1',url:'javascript:;'});
  out.push({col_type:'text_1',title:'🏠 回首页',url:'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()',extra:{lineVisible:false}});
  out.push(e.footer());
  setResult(out);
};
e.fav=function(){
  var a=e.store(e.FAVKEY),out=[];
  out.push({col_type:'text_1',title:'▍我的收藏（'+a.length+'）',extra:{lineVisible:false}});
  if(!a.length){
    out.push({col_type:'long_text',title:'还没有收藏。在任意影片详情页点「☆」即可加入。',extra:{textSize:14}});
    out.push({col_type:'text_1',title:'🏠 回首页',url:'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()',extra:{lineVisible:false}});
    setResult(out);return;
  }
  var mgr=e.g('ysz_fav_mgr','0')==='1';
  out.push({title:mgr?'✓ 完成':'🗑 管理',col_type:'scroll_button',url:e.setLink([['ysz_fav_mgr',mgr?'0':'1']],1),extra:{}});
  for(var i=0;i<a.length;i++){out.push(e.card(a[i]||{}));}
  if(mgr){
    out.push({col_type:'line'});
    out.push({col_type:'text_1',title:'▍点一下即可移除',extra:{lineVisible:false}});
    for(var i2=0;i2<a.length;i2++){
      var it2=a[i2]||{};
      out.push({col_type:'text_1',title:'🗑 移除「'+(it2.name||it2.title||it2.id)+'」',url:e.act(e.delCode(it2.si,it2.id)),extra:{lineVisible:false}});
    }
  }
  out.push({col_type:'text_1',title:'🏠 回首页',url:'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()',extra:{lineVisible:false}});
  setResult(out);
};

e.playLink=function(vid,nid,idx){
  return $('#noLoading#').lazyRule(function(v,n,i){
    var u='';
    try{u=$.require('csdown').Yszzq.playUrl(v,n,i)||'';}catch(err){}
    if(!u){try{toast('直链获取失败，请换线路或稍后重试');}catch(err2){}return 'hiker://empty';}
    if(u.indexOf('#isVideo')>0){return u;}
    return u+'#isVideo=true#';
  },String(vid||''),String(nid||'1'),String(idx||0));
};
e.playUrl=function(vid,nid,idx){
  vid=String(vid||'');
  var cut=vid.indexOf('_');
  var si=parseInt(vid.slice(0,cut),10);if(isNaN(si)||si<0||si>=e.SITES.length){si=0;}
  var id=vid.slice(cut+1);
  var lines=null;
  try{lines=JSON.parse(e.g('ysz_lines','')||'null');}catch(err){}
  if(!lines||!lines.length){
    var d=e.detailData(si,id);
    if(!d){return '';}
    lines=d.lines||[];
  }
  var k=parseInt(nid,10)-1;if(isNaN(k)||k<0){k=0;}
  var li=parseInt(idx,10);if(isNaN(li)||li<0||li>=lines.length){li=0;}
  var u='',arr=lines[li]?lines[li].eps:[],i;
  if(arr[k]&&arr[k].u){u=String(arr[k].u);}
  if(!u){for(i=0;i<lines.length;i++){if(lines[i]&&lines[i].eps&&lines[i].eps[k]&&lines[i].eps[k].u){u=String(lines[i].eps[k].u);break;}}}
  if(!u){for(i=arr.length-1;i>=0;i--){if(arr[i]&&arr[i].u){u=String(arr[i].u);break;}}}
  if(!u){return '';}
  var ep=arr[k]?arr[k].n:(arr.length?arr[arr.length-1].n:'');
  var cur={};try{cur=JSON.parse(e.g(e.CURKEY,'{}'))||{};}catch(err){}
  var h=e.store(e.HISTKEY),out=[];
  out.push({si:si,id:String(id),title:cur.name||'',pic:cur.pic||'',note:cur.remark||'',ep:ep});
  for(i=0;i<h.length&&out.length<50;i++){if(String(h[i].si)===String(si)&&String(h[i].id)===String(id)){continue;}out.push(h[i]);}
  e.saveStore(e.HISTKEY,out);
  return u;
};
e.main=function(){
  var v='home';try{v=String(e.g('ysz_view','home'))||'home';}catch(err){v='home';}
  if(v==='fen'){return e.fen();}
  if(e.fenPage()>1){setResult([]);return;}
  return e.home();
};
e.safe=function(fn){
  return function(){try{return fn();}catch(err){try{setResult([{col_type:'long_text',title:'页面出错了：'+String(err&&err.message?err.message:err)}]);}catch(e2){}e.log('render err '+err);}};
};
var _t=['home','fen','er','fav'],_i;
for(_i=0;_i<_t.length;_i++){if(e[_t[_i]]){e[_t[_i]]=e.safe(e[_t[_i]]);}}
function kHeadJsYszzq(html){
  if(window.__yszHead){return;}
  window.__yszHead=1;
  document.documentElement.innerHTML=html;
}
return e;
})(),
    Kzzy: {
NAME:'Kzzy',
ACC:'#6C5CE7',ACC2:'#00B8D9',
HOSTS:['https://m.kzzy.fun','https://kzzy.fun'],
HOST:'https://m.kzzy.fun',
// Backup domains (verified 2026-11-30): m.kzzy.fun is primary;
// kzzy.fun serves the same site + the same gate page (different
// IP). host() = last working host saved in myVar, else primary.
// kGetPath/kApiPath try the saved host first, then the rest, and
// save whichever answers — a dead primary fails over silently.
host:function(){
  var h='';
  try{h=getMyVar('kz_host','');}catch(e){h='';}
  if(h&&this.HOSTS.indexOf(h)>=0){return h;}
  return this.HOSTS[0];
},
saveHost:function(h){try{putMyVar('kz_host',h);}catch(e){}},
hostOf:function(url){var m=String(url||'').match(/^(https?:\/\/[^\/]+)/);return m?m[1]:'';},
switchHost:function(){
  var cur=this.host(),ni=0;
  for(var i=0;i<this.HOSTS.length;i++){if(this.HOSTS[i]===cur){ni=(i+1)%this.HOSTS.length;break;}}
  this.saveHost(this.HOSTS[ni]);
  return 'hiker://empty';
},
IMG:'https://s.tutu.pm/img/',
CATS:[
{id:'new',n:'最新'},
{id:'mv',n:'电影'},
{id:'tv',n:'剧集'},
{id:'ac',n:'动漫'},
{id:'hot',n:'热门',subs:[{id:'hot-mv',n:'热门电影'},{id:'hot-tv',n:'热门剧集'},{id:'hot-ac',n:'热门动漫'}]},
],
PAN_ORDER:['迅雷','夸克','光鸭','百度','UC'],
FILTER_GROUPS:[{g:'genre',n:'类型'},{g:'year',n:'年代'},{g:'region',n:'地区'},{g:'lang',n:'语言'}],
qs:function(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}return '';},
esc:function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');},
clean:function(s){
  s=String(s==null?'':s).replace(/<[^>]+>/g,' ');
  s=s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\\u0026/g,'&');
  s=s.replace(/&ldquo;/g,'\u201c').replace(/&rdquo;/g,'\u201d').replace(/&lsquo;/g,'\u2018').replace(/&rsquo;/g,'\u2019');
  s=s.replace(/&hellip;/g,'\u2026').replace(/&mdash;/g,'\u2014').replace(/&middot;/g,'\u00b7').replace(/&#39;/g,"'").replace(/&quot;/g,'"');
  return s.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
},
getVar:function(k,d){var s='';try{s=getMyVar(k,d)||'';}catch(e){}return s;},
store:function(k){var s='';try{s=getItem(k,'');}catch(e){}if(!s){return [];}try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(e){return [];}},
saveStore:function(k,a){try{setItem(k,JSON.stringify(a));}catch(e){}},
tip:function(msg){return [{title:msg,col_type:'text_center_1',url:'javascript:;'}];},
footer:function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'javascript:;'};},
// v5 small type — copied verbatim from the decrypted LZPro engine
// (workspace/your_files/量子资源-LZPro-解密-可读版.js, functions
// pill / pillSm / pushFilters total line). v4's <font size="2"> did
// NOTHING on the phone (pill/total text same size as v3, no literal
// tag shown): HTML font size 2 is ~ the app's default pill size, so
// it renders identically. LZPro's real mechanism is <font size="1">
// (the smallest HTML size) STACKED with nested <small> tags (each
// ~0.8x): category pills get size="1" + 2 <small>, sub-filter pills
// get size="1" + 3 <small>. The prefixes matter too: category pills
// use ““”” (U+201C U+201C U+201D U+201D), sub pills use ‘’‘’
// (U+2018 U+2018 U+2019 U+2019) — those are the markers LZPro
// itself uses, and the quantum screenshot proves both render small
// in this app. Do NOT "simplify" this back to size="2".
pill:function(t,active,url,kind){
  if(kind==='label'){return {title:t,col_type:'text_1',url:'javascript:;'};}
  if(kind==='sub'){return this.pillSm(t,active,url);}
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC:'#F2F3F5';
  return {title:'““””<b><font color="'+color+'"><font size="1"><small><small>'+this.esc(t)+'</small></small></font></font></b>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
pillSm:function(t,active,url){
  var color=active?'#FFFFFF':'#555555';
  var bg=active?this.ACC2:'#F2F3F5';
  return {title:'‘‘’’<font color="'+color+'"><font size="1"><small><small><small>'+this.esc(t)+'</small></small></small></font></font>',col_type:'scroll_button',url:url||'hiker://empty',extra:{backgroundColor:bg}};
},
// Row-end '>' pill (quantum style): gray chip, marks a horizontal
// scroll row that continues off-screen (cf. 南瓜 kMoreBtn). Same
// small construction as the pills in its row.
more:function(){
  return {title:'‘‘’’<font color="#555555"><font size="1"><small><small><small>&gt;</small></small></small></font></font>',col_type:'scroll_button',url:'hiker://empty',extra:{backgroundColor:'#EDEDED'}};
},
setCat:function(v){return $('#noLoading#').lazyRule(function(vv){return $.require('csdown').Kzzy.toggleCat(vv);},v);},
// Category tap = expand/collapse the filter panel (v3; v6 removed
// the separate '▲ 收起筛选' row — tapping the active cat again is
// now the only way to collapse). Tapping 电影/剧集/动漫 expands its
// four filter rows (kz_fopen = that cat); tapping the already-active,
// already-expanded cat collapses them (kz_fopen = ''); switching to
// another cat expands the new one; other pages (最新/热门/追剧/看过/
// 搜索) never show filters.
toggleCat:function(v){
  var cur=this.getVar('kz_cat','')||'new';
  var open=this.getVar('kz_fopen','');
  if((v==='mv'||v==='tv'||v==='ac')&&cur===v&&open===v){
    try{putMyVar('kz_fopen','');}catch(e){}
  }else{
    try{putMyVar('kz_cat',v);}catch(e){}
    try{putMyVar('kz_fopen',(v==='mv'||v==='tv'||v==='ac')?v:'');}catch(e){}
  }
  refreshPage(false);return 'hiker://empty';
},
setTab:function(v){return $('#noLoading#').lazyRule(function(vv){putMyVar('kz_tab',vv);putMyVar('kz_pan','');refreshPage(false);return 'hiker://empty';},v);},
setPan:function(v){return $('#noLoading#').lazyRule(function(vv){putMyVar('kz_pan',vv);refreshPage(false);return 'hiker://empty';},v);},
hash:function(s){var h=5381,i,c;for(i=0;i<String(s).length;i++){c=String(s).charCodeAt(i);h=((h<<5)+h+c)|0;}return 'h'+(h>>>0).toString(16);},
// Parse the site's own filter panel (list pages only): four rows
// 类型/年代/地区/语言, each a list of {v, n}; v is the query value
// (the Chinese label; '' for 全部). The panel is on every list page,
// filtered or not, with identical options for mv/tv/ac (verified
// 2026-11-30: genre 39, year 20, region 22, lang 19). Returns {}
// when the page has no panel (home/hot).
parseFilters:function(html){
  var out={},m;
  var rx=/<div class="filters__row" data-group="([^"]+)">([\s\S]*?)<\/div>\s*(?=<div class="filters__row"|<\/div>)/g;
  while((m=rx.exec(html))!==null){
    var g=m[1],body=m[2],opts=[],m2;
    var crx=/<a class="fchip[^"]*"[^>]*href="[^"]*"[^>]*>([^<]+)<\/a>/g;
    while((m2=crx.exec(body))!==null){
      var name=this.clean(m2[1]);
      if(!name){continue;}
      opts.push({v:name==='全部'?'':name,n:name});
    }
    if(opts.length){out[g]=opts;}
  }
  return out;
},
getFilters:function(cat){
  var f={genre:'',year:'',region:'',lang:''};
  try{
    var all=JSON.parse(this.getVar('kz_f','')||'{}');
    if(all&&all[cat]){for(var k in f){if(typeof all[cat][k]==='string'){f[k]=all[cat][k];}}}
  }catch(e){}
  return f;
},
setFilter:function(group,val){
  return $('#noLoading#').lazyRule(function(g,v){
    var cat='';try{cat=getMyVar('kz_cat','')||'new';}catch(e){}
    var all={};try{all=JSON.parse(getMyVar('kz_f','')||'{}');}catch(e){all={};}
    if(!all[cat]){all[cat]={genre:'',year:'',region:'',lang:''};}
    all[cat][g]=v;
    try{putMyVar('kz_f',JSON.stringify(all));}catch(e){}
    refreshPage(false);return 'hiker://empty';
  },group,val);
},
filterSig:function(cat,f){return cat+'|'+(f.genre||'')+'|'+(f.year||'')+'|'+(f.region||'')+'|'+(f.lang||'');},
// Total line (v4, quantum style): "共约 N 部 · 按更新时间".
// The list page carries NO exact total — only pager total pages — so N
// is pages x 48 and labelled 约 (the last page is partial, so it reads
// high). The pager total is trustworthy with 0 filters (50) or >=2
// filters (combined filters narrow it, e.g. 科幻+2026 -> 3 pages), but
// with exactly 1 filter the site still shows 50 pages (v2 quirk: paging
// then hits empty pages), so for a single filter no total is shown at
// all — only the selected values. Returns '' when there is nothing
// honest to show.
totalLine:function(f,pages){
  var parts=[];
  if(f.genre){parts.push(f.genre);}
  if(f.year){parts.push(f.year);}
  if(f.region){parts.push(f.region);}
  if(f.lang){parts.push(f.lang);}
  if(pages&&pages>0&&parts.length!==1){
    return '共约 '+(pages*48)+' 部 · 按更新时间'+(parts.length?(' · 已选：'+parts.join(' / ')):'');
  }
  if(parts.length){return '已选：'+parts.join(' / ')+' · 按更新时间';}
  return '';
},
// Small gray text for the total line — LZPro's own construction
// (pushFilters): ‘’‘’ prefix + <small> + <font color>. Same reason
// as the pills: <font size="2"> alone was a no-op on the phone.
totalText:function(s){return '‘‘’’<small><font color=#999999>'+this.esc(s)+'</font></small>';},
// Four server-side filter rows (list pages, page 1 only): 类型/年代/
// 地区/语言. Options come from the fetched page's own filter panel;
// the active option gets the cyan sub-pill. v4 (quantum style): each
// row is a single-line horizontal scroll row — pills + '>' + blank_block
// (cf. 南瓜 kSubRow); no '类型/年代/地区/语言' text labels, the rows
// start straight at '全部' like the screenshot.
pushFilterRows:function(d,cat,flt,panels){
  if(cat!=='mv'&&cat!=='tv'&&cat!=='ac'){return;}
  var groups=this.FILTER_GROUPS;
  for(var gi=0;gi<groups.length;gi++){
    var g=groups[gi],opts=panels[g.g]||[];
    if(!opts.length){continue;}
    for(var oi=0;oi<opts.length;oi++){
      var o=opts[oi];
      var act=(flt[g.g]||'')===o.v;
      d.push(this.pill(o.n,act,act?'hiker://empty':this.setFilter(g.g,o.v),'sub'));
    }
    d.push(this.more());
    d.push({col_type:'blank_block'});
  }
},
// ---- SHA-256 (FIPS 180-4), compact synchronous implementation.
// H0..H7 and the 64 round constants are generated from primes at
// first use (square roots for H, cube roots for K), as the spec
// defines them. Input here is always ASCII (TOKEN + ':' + nonce),
// so bytes are single-byte char codes.
sha256:function(msg){
  function rr(v,a){return (v>>>a)|(v<<(32-a));}
  var H=[],K=[],pc=0,comp={},c,i;
  for(c=2;pc<64;c++){
    if(!comp[c]){
      for(i=0;i<313;i+=c){comp[i]=c;}
      H[pc]=(Math.pow(c,0.5)*4294967296)|0;
      K[pc++]=(Math.pow(c,1/3)*4294967296)|0;
    }
  }
  var bytes=[],bitLen=msg.length*8;
  for(i=0;i<msg.length;i++){bytes.push(msg.charCodeAt(i)&255);}
  bytes.push(128);
  while(bytes.length%64!==56){bytes.push(0);}
  bytes.push(0,0,0,0,(bitLen>>>24)&255,(bitLen>>>16)&255,(bitLen>>>8)&255,bitLen&255);
  var W=new Array(64),a,b,cc,d,e,f,g,h,t1,t2,off;
  for(off=0;off<bytes.length;off+=64){
    for(i=0;i<16;i++){W[i]=((bytes[off+i*4]<<24)|(bytes[off+i*4+1]<<16)|(bytes[off+i*4+2]<<8)|bytes[off+i*4+3]);}
    for(i=16;i<64;i++){
      var s0=rr(W[i-15],7)^rr(W[i-15],18)^(W[i-15]>>>3);
      var s1=rr(W[i-2],17)^rr(W[i-2],19)^(W[i-2]>>>10);
      W[i]=(W[i-16]+s0+W[i-7]+s1)|0;
    }
    a=H[0];b=H[1];cc=H[2];d=H[3];e=H[4];f=H[5];g=H[6];h=H[7];
    for(i=0;i<64;i++){
      var S1=rr(e,6)^rr(e,11)^rr(e,25);
      var ch=(e&f)^((~e)&g);
      t1=(h+S1+ch+K[i]+W[i])|0;
      var S0=rr(a,2)^rr(a,13)^rr(a,22);
      var maj=(a&b)^(a&cc)^(b&cc);
      t2=(S0+maj)|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=b;b=a;a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+cc)|0;H[3]=(H[3]+d)|0;
    H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
  }
  var out='';
  for(i=0;i<8;i++){out+=('00000000'+(H[i]>>>0).toString(16)).slice(-8);}
  return out;
},
isVerify:function(html){
  var s=String(html||'');
  if(s.indexOf('正在验证访问环境')>=0){return true;}
  if(s.indexOf('__gate/verify')>=0){return true;}
  if(/var TOKEN\s*=\s*"[^"]+"/.test(s)){return true;}
  return false;
},
// Solve the gate PoW on a verify page: find nonce with
// sha256(TOKEN + ':' + nonce) starting with '000' (DIFF=3),
// then GET /__gate/verify. 15s cap, same as the site.
// Returns true only when the server answers {"ok":1}.
// host = the host the verify page came from — the verify GET must
// go to THAT host (v13: the old code always used this.HOST, so a
// failover fetch would verify against the wrong host).
solveGate:function(vhtml,host){
  var m=String(vhtml||'').match(/var TOKEN\s*=\s*"([^"]+)"/);
  if(!m||!m[1]){return false;}
  var token=m[1],nonce=0,found=false,start=0;
  try{start=Date.now();}catch(e){start=0;}
  while(nonce<500000){
    var h=this.sha256(token+':'+nonce);
    if(h&&h.substr(0,3)==='000'){found=true;break;}
    nonce++;
    if(nonce%2000===0){
      var now=0;
      try{now=Date.now();}catch(e){now=0;}
      if(start&&now&&now-start>15000){return false;}
    }
  }
  if(!found){return false;}
  var r='';
  try{r=fetch((host||this.HOST)+'/__gate/verify?c='+encodeURIComponent(token)+'&n='+nonce);}catch(e){r='';}
  if(r&&r.indexOf('"ok":1')>=0){return true;}
  return false;
},
// Gated fetch: fetch once; on a verify page solve the PoW once and
// re-fetch. Sets this._blocked ('verify' | 'empty' | '') so callers
// can show the right message instead of "没有片子".
// NOTE: whether the kzzy_gate cookie survives into the next fetch
// depends on the engine's own cookie jar — that is unproven on the
// phone. If it does not persist, the re-fetch is a verify page again
// and this returns '' with _blocked='verify'.
kGet:function(url){
  this._blocked='';
  var host=this.hostOf(url)||this.HOST;
  var t='';
  try{t=fetch(url);}catch(e){t='';}
  if(t&&this.isVerify(t)){
    if(this.solveGate(t,host)){
      try{t=fetch(url);}catch(e){t='';}
    }
    if(t&&this.isVerify(t)){this._blocked='verify';return '';}
    if(!t){this._blocked='empty';return '';}
    try{putMyVar('kz_gate','1');}catch(e){}
    this._blocked='';
    return t;
  }
  if(!t){this._blocked='empty';return '';}
  return t;
},
kApi:function(url){
  var t='';
  try{t=fetch(url);}catch(e){t='';}
  if(!t){return null;}
  try{return JSON.parse(t);}catch(e){return null;}
},
// Try the saved host first, then the other hosts in HOSTS; save
// whichever answers, so the next call goes straight there. A host
// counts as failed only when kGet/kApi comes back empty — a host
// that answers with real content wins, even if it is the backup.
kGetPath:function(path){
  var order=[],h=this.host(),i;
  order.push(h);
  for(i=0;i<this.HOSTS.length;i++){if(this.HOSTS[i]!==h){order.push(this.HOSTS[i]);}}
  for(i=0;i<order.length;i++){
    var html=this.kGet(order[i]+path);
    if(html){this.saveHost(order[i]);return html;}
  }
  return '';
},
kApiPath:function(path){
  var order=[],h=this.host(),i;
  order.push(h);
  for(i=0;i<this.HOSTS.length;i++){if(this.HOSTS[i]!==h){order.push(this.HOSTS[i]);}}
  for(i=0;i<order.length;i++){
    var j=this.kApi(order[i]+path);
    if(j){this.saveHost(order[i]);return j;}
  }
  return null;
},
posterUrl:function(dir,id){
  if(!dir||!id){return '';}
  return this.IMG+dir+'/'+id+'/256.webp';
},
detailPageUrl:function(dir,id){return this.host()+'/father/'+dir+'/'+id;},
parseCards:function(html){
  var items=[],seen={},m;
  var rx=/<a[^>]*class="card"[^>]*href="\/father\/([a-z]+)\/([A-Za-z0-9]+)"[^>]*>/g;
  while((m=rx.exec(html))!==null){
    var dir=m[1],id=m[2],key=dir+'/'+id;
    if(seen[key]){continue;}
    var end=html.indexOf('</a>',m.index);
    var inner=end>0?html.slice(m.index,end):'';
    var tm=inner.match(/card__title">([^<]*)</);
    if(!tm||!this.clean(tm[1])){continue;}
    var title=this.clean(tm[1]);
    var meta='';
    var mm=inner.match(/card__meta">([\s\S]{0,80}?)</);
    if(mm){meta=this.clean(mm[1]);}
    var panN='',magN='';
    var pm=inner.match(/bg--pan"[^>]*>\s*<i>(\d+)<\/i>/);
    if(pm){panN=pm[1];}
    var gm=inner.match(/bg--magnet"[^>]*>\s*<i>(\d+)<\/i>/);
    if(gm){magN=gm[1];}
    var db='',im='';
    var dm=inner.match(/score--db"[^>]*>([\d.]+)</);
    if(dm){db=dm[1];}
    var im2=inner.match(/score--im"[^>]*>([\d.]+)</);
    if(im2){im=im2[1];}
    var note=meta;
    if(panN){note+=(note?' · ':'')+panN+'盘';}
    if(magN){note+=(note?' · ':'')+magN+'磁';}
    if(db){note+=(note?' · ':'')+'豆瓣 '+db;}
    else if(im){note+=(note?' · ':'')+'IMDb '+im;}
    seen[key]=1;
    items.push({dir:dir,id:id,title:title,pic:this.posterUrl(dir,id),note:note});
  }
  return items;
},
parsePager:function(html){
  var pages=0,hasNext=false;
  var pm=html.match(/pager__info">\s*(\d+)\s*\/\s*(\d+)/);
  if(pm){pages=parseInt(pm[2],10)||0;}
  if(/<a[^>]*class="pager__btn"[^>]*>[^<]*下一页/.test(html)){hasNext=true;}
  return {pages:pages,hasNext:hasNext};
},
// Homepage hero slides (slide__link, 6 in the fixture): title +
// alias. The alias sometimes carries a real episode status
// ("全30集 · 4K", "凡人修仙传 第177-228集"); sometimes it is just
// an alias title ("八仙之瞒天过海", "刘医生返乡记"). Only a status
// pattern becomes a badge (status:''); grid cards have no episode
// status at all (meta is just "年份 · 地区"), so never invent one.
parseSlides:function(html){
  var out=[],seen={},m;
  var rx=/<a[^>]*class="slide__link"[^>]*href="\/father\/([a-z]+)\/([A-Za-z0-9]+)"[^>]*>([\s\S]{0,4000}?)<\/a>/g;
  while((m=rx.exec(html))!==null){
    var dir=m[1],id=m[2],body=m[3],key=dir+'/'+id;
    if(seen[key]){continue;}
    var tm=body.match(/slide__title">([^<]*)/);
    if(!tm||!this.clean(tm[1])){continue;}
    var title=this.clean(tm[1]);
    var alias='';
    var am=body.match(/slide__alias">([\s\S]{0,120}?)</);
    if(am){alias=this.clean(am[1]);}
    var status='';
    var sm=alias.match(/全\d+集|第\d+(?:-\d+)?集|更新至\d+集|正片|全集完结/);
    if(sm){status=sm[0];}
    seen[key]=1;
    out.push({dir:dir,id:id,title:title,pic:this.posterUrl(dir,id),note:'',status:status});
  }
  return out;
},
// Banner slides: hero slides first (they carry real status badges),
// then wall cards to fill up to 8, deduped. Grid cards have no
// status, so their badge is '' (no badge drawn).
bannerSlides:function(res){
  var slides=[];
  if(res.slides){
    for(var i=0;i<res.slides.length&&slides.length<8;i++){slides.push(res.slides[i]);}
  }
  for(var j=0;j<res.items.length&&slides.length<8;j++){
    var it=res.items[j],dup=false;
    for(var k=0;k<slides.length;k++){if(slides[k].dir===it.dir&&slides[k].id===it.id){dup=true;break;}}
    if(!dup){slides.push({dir:it.dir,id:it.id,title:it.title,pic:it.pic,note:it.note||'',status:''});}
  }
  return slides;
},
// flt: {genre,year,region,lang} — server-side params, combined in
// one URL (verified: genre+year both honored, pager 50->3).
// Omitted flt falls back to the stored filters for the cat.
listFor:function(catId,page,flt){
  var path='',limit=48;
  if(catId==='new'){path='/father';limit=36;}
  else if(catId==='mv'||catId==='tv'||catId==='ac'){
    if(!flt){flt=this.getFilters(catId);}
    path='/father/list?dir='+catId;
    var q='';
    if(flt.genre){q+='&genre='+encodeURIComponent(flt.genre);}
    if(flt.year){q+='&year='+encodeURIComponent(flt.year);}
    if(flt.region){q+='&region='+encodeURIComponent(flt.region);}
    if(flt.lang){q+='&lang='+encodeURIComponent(flt.lang);}
    path+=q+(page>1?('&page='+page):'');
  }
  else if(catId==='hot-mv'||catId==='hot-tv'||catId==='hot-ac'){path='/father/hot?dir='+catId.slice(4);limit=60;}
  else{return null;}
  var html=this.kGetPath(path);
  if(!html){return {blocked:this._blocked||'empty',items:[],total:0,limit:limit};}
  var items=this.parseCards(html);
  if(catId==='new'){return {items:items,total:items.length,limit:36,pages:1,slides:this.parseSlides(html)};}
  if(catId.indexOf('hot-')===0){return {items:items,total:items.length,limit:60,pages:1};}
  var pg=this.parsePager(html);
  return {items:items,total:items.length,limit:48,pages:pg.pages,hasNext:pg.hasNext,filters:this.parseFilters(html)};
},
searchFor:function(kw){
  var q=encodeURIComponent(kw);
  var html=this.kGetPath('/father/search?q='+q);
  if(!html){return {blocked:this._blocked||'empty',items:[],total:0};}
  var counts={mv:0,seed:0,pan:0};
  var cm=html.match(/影视\s*(\d+)\s*·\s*种子\s*(\d+)\s*·\s*网盘\s*(\d+)/);
  if(cm){counts={mv:parseInt(cm[1],10)||0,seed:parseInt(cm[2],10)||0,pan:parseInt(cm[3],10)||0};}
  var items=[],seen={},m;
  var rx=/<article[^>]*class="rrow"[^>]*data-dir="([a-z]+)"[^>]*data-id="([A-Za-z0-9]+)"[^>]*>([\s\S]{0,3000}?)<\/article>/g;
  while((m=rx.exec(html))!==null){
    var dir=m[1],id=m[2],body=m[3],key=dir+'/'+id;
    if(seen[key]){continue;}
    var title='',year='';
    var tm=body.match(/rrow__title">([^<]*?)\s*<span class="rrow__year">\((\d{4})\)<\/span>/);
    if(tm){title=this.clean(tm[1]);year=tm[2];}
    else{
      var tm2=body.match(/rrow__title">([^<]+)</);
      if(tm2){title=this.clean(tm2[1]);}
    }
    if(!title){continue;}
    var tag='';
    var gm=body.match(/rrow__tag">([^<]*)</);
    if(gm){tag=this.clean(gm[1]);}
    var db='',im='';
    var dm=body.match(/豆瓣\s*([\d.]+)/);
    if(dm){db=dm[1];}
    var im2=body.match(/IMDb\s*([\d.]+)/);
    if(im2){im=im2[1];}
    var note=(year?year+' · ':'')+tag;
    if(db){note+=(note?' · ':'')+'豆瓣 '+db;}
    if(im){note+=(note?' · ':'')+'IMDb '+im;}
    seen[key]=1;
    items.push({dir:dir,id:id,title:title,pic:this.posterUrl(dir,id),note:note});
  }
  return {items:items,total:counts.mv,counts:counts,pages:1,hasNext:false};
},
// resources API needs no gate (verified: 200 without cookie).
resources:function(dir,id){
  var j=this.kApiPath('/api/father/resources?dir='+encodeURIComponent(dir)+'&id='+encodeURIComponent(id));
  if(!j||j.code!==200||!j.data){return null;}
  return {pan:j.data.pan||[],mag:j.data.magnet||[]};
},
// Pan groups follow the site's own order (detail.js): 迅雷、夸克、
// 光鸭、百度、UC, then the rest by count desc. is_owner ("推荐")
// first inside each group, stable order otherwise.
groupPan:function(pan){
  var groups={},ord=[],i,j;
  for(i=0;i<pan.length;i++){
    var it=pan[i],key=it.pan||'网盘';
    if(!groups[key]){groups[key]=[];ord.push(key);}
    groups[key].push(it);
  }
  for(i=0;i<ord.length;i++){
    var own=[],rest=[];
    for(j=0;j<groups[ord[i]].length;j++){
      if(groups[ord[i]][j].is_owner){own.push(groups[ord[i]][j]);}else{rest.push(groups[ord[i]][j]);}
    }
    groups[ord[i]]=own.concat(rest);
  }
  var order=this.PAN_ORDER;
  ord.sort(function(a,b){
    var ia=order.indexOf(a),ib=order.indexOf(b);
    if(ia<0){ia=order.length;}
    if(ib<0){ib=order.length;}
    if(ia!==ib){return ia-ib;}
    return groups[b].length-groups[a].length;
  });
  var out=[];
  for(i=0;i<ord.length;i++){out.push({name:ord[i],items:groups[ord[i]]});}
  return out;
},
// Same as the site's appendCode (detail.js): put the extraction code
// into the share URL when it is not already there.
appendCode:function(url,code){
  url=String(url||'');code=String(code||'');
  if(!code){return url;}
  if(/[?&](pwd|password)=/.test(url)){return url;}
  return url+(url.indexOf('?')>=0?'&':'?')+'pwd='+encodeURIComponent(code);
},
// Jump to the matching pan rule (copied from 网盘合搜 v3, same
// address forms from the 光影4K home_rule "u" page). Domain-based:
// aliyundrive/alipan -> 云盘君.简, pan.quark.cn / drive.uc.cn ->
// Quark.简, pan.baidu.com -> 百度云盘, pan.xunlei.com -> 迅雷,
// cloud.189.cn -> 天翼网盘, guangyapan.com -> 光鸭云盘 (v8, same
// diaoyong entry the v7 magnet jump uses),
// 115.com/115cdn.com/anxia.com -> 115.简 (v9, 115Share page,
// code rides in the sc text as ?pwd=), yun.139.com -> 移动云盘
// (v9, diaoyong page, code appended as ' 提取码:<code>'),
// 123pan / 123684.com -> 123云盘 (v9, diaoyong page;
// *.share.123pan.cn/123pan/<key> links are normalised to the
// rule's own canonical https://www.123pan.com/s/<key> form;
// a bare 123pan.cn form the rule's parser cannot read returns
// null). Anything else returns null (browser row only, never
// invent a rule address).
jumpInfo:function(url,code){
  url=String(url||'');code=String(code||'');
  if(url.indexOf('aliyundrive.com')>=0||url.indexOf('aliyundrive.net')>=0||url.indexOf('alipan.com')>=0){
    return {rule:'云盘君.简',pan:'阿里云盘',label:'🚀 跳转阿里云盘',jump:'hiker://page/aliyun?page=fypage&realurl='+encodeURIComponent(url)+'&rule=云盘君.简'};
  }
  if(url.indexOf('://pan.quark.cn')>=0){
    return {rule:'Quark.简',pan:'夸克',label:'🚀 跳转夸克网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://drive.uc.cn')>=0){
    return {rule:'Quark.简',pan:'UC',label:'🚀 跳转 UC 网盘',jump:'hiker://page/quarkList?realurl='+encodeURIComponent(url)+'&rule=Quark.简&sharePwd='+code};
  }
  if(url.indexOf('://pan.baidu.com')>=0){
    return {rule:'百度云盘',pan:'百度',label:'🚀 跳转百度云盘',jump:'hiker://page/fxlj?rule=百度云盘&realurl='+url};
  }
  if(url.indexOf('://pan.xunlei.com')>=0){
    return {rule:'迅雷',pan:'迅雷',label:'🚀 跳转迅雷云盘',jump:'hiker://page/diaoyong?rule=迅雷&page=fypage#'+url};
  }
  // v8: 光鸭云盘 share link. The 光鸭云盘 rule's own diaoyong page
  // (~/workspace/user/files/_____9_m738.txt) documents:
  // "hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl=" +
  // encodeURIComponent(input); the page decodes realurl and runs
  // $.require('csdown').share_get(realurl). For a guangya link,
  // share_get -> parseShareUrl pulls shareKey AND sharePwd out of
  // the URL itself (?code= / 提取码文字 / #? + 4 chars) and POSTs
  // userres/v1/get_share_access_token with {"code": sharePwd,
  // "shareId": shareKey} — there is NO separate sharePwd parameter
  // in the 光鸭云盘 call interface, so the code must ride inside
  // the URL as ?code=. kzzy's 光鸭 items carry code='' and the code
  // (when present) is already embedded in the URL as ?code=, so the
  // url passed in (full, after appendCode) is used as-is; only if a
  // separate code were ever supplied and the URL had no code= do we
  // append ?code=<code> (the rule's own form, not an invented param).
  if(url.indexOf('guangyapan.com')>=0){
    var u=url;
    if(code&&u.indexOf('code=')<0){u=u+(u.indexOf('?')>=0?'&':'?')+'code='+encodeURIComponent(code);}
    return {rule:'光鸭云盘',pan:'光鸭',label:'🚀 跳转光鸭云盘',jump:'hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl='+encodeURIComponent(u)};
  }
  if(url.indexOf('cloud.189.cn')>=0||url.indexOf('content.21cn.com')>=0){
    return {rule:'天翼网盘',pan:'天翼',label:'🚀 跳转天翼网盘',jump:'hiker://page/diaoyong?rule=天翼网盘&realurl='+encodeURIComponent(url)};
  }
  // v9: 115.简 share link. The 115.简 rule's own "115分享"
  // (115Share) page (~/workspace/user/files/115_12_j22c.txt)
  // reads sc (share text) + rc (code fallback) params and runs
  // api.share.normalize(sc, rc) -> parseShareLink: hosts
  // 115cdn.com / 115.com.cn / 115.com / anxia.com, /s/<code>,
  // code from ?password= / ?pwd= / receive_code= params or
  // "提取码：" text (verified by running the rule's own
  // parseShareLink in Node: ?pwd=bcf6 -> {sc, rc:'bcf6'}).
  // Entry (per the file): hiker://page/115Share?rule=115.简&
  // page=fypage&nav={timestamp}&sc={encodeURIComponent(share
  // text)}; nav is a fresh-entry token (Date.now()); the code
  // rides inside the sc text as ?pwd= (appendCode already put it
  // there), so no separate rc param is needed.
  if(url.indexOf('115.com')>=0||url.indexOf('115cdn.com')>=0||url.indexOf('anxia.com')>=0){
    return {rule:'115.简',pan:'115',label:'🚀 跳转115网盘',jump:'hiker://page/115Share?rule=115.简&page=fypage&nav='+Date.now()+'&sc='+encodeURIComponent(url)};
  }
  // v9: 移动云盘 share link. The 移动云盘 rule's own "调用"
  // (diaoyong) page (~/workspace/user/files/____11_juow.txt)
  // documents: hiker://page/diaoyong?rule=移动云盘&page=fypage&
  // realurl= + encodeURIComponent(input); the page decodes realurl
  // and runs $.require('csdown').share_get(realurl), whose
  // parseShareUrl only recognises yun.139.com/.../i/<key> and only
  // takes the code from "提取码:<4 chars>" text (verified by
  // running the rule's own parseShareUrl in Node: full URL +
  // ' 提取码:brij' -> {shareKey, sharePwd:'brij'}; a bare ?pwd=
  // in the URL is NOT recognised). So the code is appended as
  // ' 提取码:<code>' here, in the jump address only — appendCode
  // is untouched, so the browser row keeps a clean URL.
  if(url.indexOf('yun.139.com')>=0){
    var inp=url;
    if(code){inp=inp+' 提取码:'+code;}
    return {rule:'移动云盘',pan:'移动',label:'🚀 跳转移动云盘',jump:'hiker://page/diaoyong?rule=移动云盘&page=fypage&realurl='+encodeURIComponent(inp)};
  }
  // v9: 123云盘 share link. The 123云盘 rule's own "调用"
  // (diaoyong) page (~/workspace/user/files/___13_zpzm.txt)
  // documents: hiker://page/diaoyong?rule=123云盘&page=fypage&
  // realurl= + encodeURIComponent(input); the page decodes realurl
  // and runs $.require('csdown').share_get(realurl), whose
  // parseShareUrl only recognises 123*.com /s/<key> or /share/<key>
  // (verified by running the rule's own parseShareUrl in Node).
  // kzzy's real 123 items are *.share.123pan.cn/123pan/<key>,
  // which that parser does NOT recognise (shareKey='' ->
  // "分享链接格式错误"), so the host+path are normalised to the
  // rule's own canonical form https://www.123pan.com/s/<key> with
  // the SAME shareKey from the site data (?pwd=<code> when a code
  // is present — the rule's pwdPatterns accept ?pwd= / ?code= /
  // ?key= / ?密码=, so the code is read back from any of those).
  // A bare 123pan.cn form (e.g. /s/<key>) the parser cannot read
  // either (it needs a *123*.com host), so it returns null
  // (browser row only); 123684.com IS a *123*.com host and passes
  // through. The normalisation is NOT verified end-to-end live
  // (the 123 config API apigate.123795.com returns 000 from this
  // machine), so the phone test must confirm the jump really
  // opens the share.
  if(url.indexOf('123pan')>=0||url.indexOf('123684.com')>=0){
    var u=url;
    var km=u.match(/123pan\.(?:cn|com)\/123pan\/([A-Za-z0-9_-]+)/);
    if(km){
      var pwd=code;
      if(!pwd){var pm=u.match(/[?&](?:pwd|password|code|key|密码)=([A-Za-z0-9]{4})/i);if(pm){pwd=pm[1];}}
      u='https://www.123pan.com/s/'+km[1]+(pwd?'?pwd='+pwd:'');
    }else if(u.indexOf('123pan.cn')>=0&&!/[?&](?:sharekey|key)=[A-Za-z0-9_-]+/i.test(u)){
      return null;
    }
    return {rule:'123云盘',pan:'123',label:'🚀 跳转123云盘',jump:'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(u)};
  }
  return null;
},
hasRule:function(title){
  try{return fetch('hiker://home@'+title).length>15;}catch(e){return false;}
},
// Magnet jumps (v7). All three entries verified in the rule files
// the user sent — nothing fabricated:
// 迅雷: 光影4K home_rule "u" page magnet branch
// (~/workspace/user/files/___1_c4dd.txt): input starts with "magnet"
// -> fetch("hiker://home@迅雷").length>15 -> open
// hiker://page/diaoyong?rule=迅雷&page=fypage# + RAW magnet link
// (not encoded — rides after # as the fragment; same diaoyong entry
// the 迅雷 pan jump uses in jumpInfo).
// 光鸭云盘: its own home_rule "调用" (diaoyong) page
// (~/workspace/user/files/_____9_m738.txt) documents the call form:
// "hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl=" +
// encodeURIComponent(input); the page runs
// $.require('csdown').share_get(realurl), whose else branch resolves
// non-guangya links (magnet:/ed2k:/bt:/ftp:/.torrent/thunder:) via
// cloudcollection/v1/batch_resolve_res (offline/cloud-collection
// resolution) and lists the file with 转存. Magnet is encoded.
// PikPak: its own home_rule "调用页面" (fxlj) page
// (~/workspace/user/files/___10_72e2.txt) documents the call form:
// "hiker://page/fxlj?rule=PikPak&realurl=" + encodeURIComponent(input);
// the page decodes realurl; a non-pikpak input goes to
// search_magnet({urls: input}), which resolves the magnet via
// drive/v1/resource/list and lists the files with 下载. Magnet encoded.
// Order: 迅雷, 光鸭云盘, PikPak. No sharePwd: magnets carry no code.
magnetJumps:function(magnet){
  magnet=String(magnet||'');
  return [
    {rule:'迅雷',pan:'迅雷',label:'🚀 跳转迅雷',jump:'hiker://page/diaoyong?rule=迅雷&page=fypage#'+magnet},
    {rule:'光鸭云盘',pan:'光鸭云盘',label:'🚀 跳转光鸭云盘',jump:'hiker://page/diaoyong?rule=光鸭云盘&page=fypage&realurl='+encodeURIComponent(magnet)},
    {rule:'PikPak',pan:'PikPak',label:'🚀 跳转PikPak',jump:'hiker://page/fxlj?rule=PikPak&realurl='+encodeURIComponent(magnet)}
  ];
},
detailFor:function(dir,id,title,pic,note){
  var html=this.kGetPath('/father/'+dir+'/'+id);
  if(!html){return {blocked:this._blocked||'empty'};}
  var tm=html.match(/detail__title">\s*([^<]*)/);
  if(tm){var tt=this.clean(tm[1]);if(tt){title=tt;}}
  var st='';
  var sm=html.match(/<p class="detail__status">([\s\S]{0,200}?)<\/p>/);
  if(sm){st=this.clean(sm[1]);}
  var meta={};
  var rx=/<dt>([^<]+)<\/dt>\s*<dd[^>]*>([\s\S]{0,600}?)<\/dd>/g,m;
  while((m=rx.exec(html))!==null){var k=this.clean(m[1]);if(k&&!(k in meta)){meta[k]=this.clean(m[2]);}}
  var actor=meta['主演']||'';
  var scores=[];
  var rrx=/<span class="rating__score[^"]*">([\d.]+)<\/span>[\s\S]{0,400}?<span class="rating__source">([^<]+)<\/span>[\s\S]{0,200}?<span class="rating__count">([^<]+)<\/span>/g,m2;
  while((m2=rrx.exec(html))!==null){scores.push({src:this.clean(m2[2]),v:m2[1],n:this.clean(m2[3])});}
  var intro='';
  var im=html.match(/<p[^>]*class="summary[^"]*"[^>]*>([\s\S]*?)<\/p>/);
  if(im){intro=this.clean(im[1]);}
  var seasons=[];
  var srx=/<a[^>]*class="seasons__item([^"]*)"[^>]*href="\/father\/([a-z]+)\/([A-Za-z0-9]+)"[^>]*>([\s\S]{0,120}?)<\/a>/g,m3;
  while((m3=srx.exec(html))!==null){
    seasons.push({dir:m3[2],id:m3[3],name:this.clean(m3[4]).replace(/^\d+\.\s*/,''),cur:m3[1].indexOf('is-active')>=0});
  }
  if(!pic){pic=this.posterUrl(dir,id);}
  var infos=[];
  if(st){infos.push(['状态',st]);}
  if(meta['导演']){infos.push(['导演',meta['导演']]);}
  if(meta['地区']){infos.push(['地区',meta['地区']]);}
  if(scores.length){
    var sc='';
    for(var si=0;si<scores.length;si++){sc+=(sc?' · ':'')+scores[si].src+' '+scores[si].v+'（'+scores[si].n+'）';}
    infos.push(['评分',sc]);
  }
  var badges=[];
  if(meta['类型']){
    var tt2=meta['类型'].split(/\s*\/\s*/);
    for(var bi=0;bi<tt2.length&&badges.length<4;bi++){if(tt2[bi]){badges.push(tt2[bi]);}}
  }
  var res=this.resources(dir,id);
  return {title:title,pic:pic,note:note,badges:badges,infos:infos,actor:actor,intro:intro,seasons:seasons,meta:meta,res:res};
},
detailUrl:function(dir,id,title,pic,note){
  return 'hiker://empty?page=fypage&dir='+encodeURIComponent(dir||'')+'&id='+encodeURIComponent(id||'')+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'&note='+encodeURIComponent(note||'')+'&site=kz#noHistory#@rule=js:$.require("csdown").detail("kz")';
},
resUrl:function(dir,id,type,idx,title,pic){
  return 'hiker://empty?page=fypage&dir='+encodeURIComponent(dir||'')+'&id='+encodeURIComponent(id||'')+'&type='+type+'&idx='+idx+'&title='+encodeURIComponent(title||'')+'&pic='+encodeURIComponent(pic||'')+'#noHistory#@rule=js:$.require("csdown").resPage("kz")';
},
addFav:function(it){
  var a=this.store('kz_fav');
  for(var i=0;i<a.length;i++){if(a[i].dir===it.dir&&a[i].id===it.id){return 'hiker://empty';}}
  a.unshift(it);this.saveStore('kz_fav',a);return 'hiker://empty';
},
toggleFav:function(dir,id,title,pic,note){
  var a=this.store('kz_fav'),out=[],found=false;
  for(var i=0;i<a.length;i++){if(a[i].dir===dir&&a[i].id===id){found=true;continue;}out.push(a[i]);}
  if(!found){out.unshift({dir:dir,id:id,title:title,pic:pic,note:note});}
  this.saveStore('kz_fav',out);refreshPage(false);return 'hiker://empty';
},
recordHist:function(dir,id,title,pic){
  var h=this.store('kz_hist'),out=[];
  out.push({dir:dir,id:id,title:title,pic:pic||'',note:''});
  for(var i=0;i<h.length&&out.length<50;i++){if(h[i].dir===dir&&String(h[i].id)===String(id)){continue;}out.push(h[i]);}
  this.saveStore('kz_hist',out);
},
curCat:function(){
  var c=this.getVar('kz_cat','');
  if(!c){c='new';}
  if(c==='hot'){c='hot-mv';}
  return c;
},
pushBanner:function(d,slides){
  // v10: 咸鱼影视🐟·金牌版轮播 — copied from that rule's own tpl
  // page (~/workspace/user/files/___14_zgj7.txt, bannerCard; the
  // same code yszzq v2 landed verbatim, only RN + the magnifier
  // differ). 横向自动滚动条 + 圆点 + 模糊背景：two blurred bg
  // layers cross-fade to the current card's poster; the track is
  // duplicated for a seamless loop and auto-scrolls via
  // requestAnimationFrame; dots follow the card; the magnifier
  // opens search. Cards are 96x144 (STEP=106). The card click is a
  // document-level interceptor: bridge.open({rule:'影视聚合',
  // title, url}) with a location.href fallback. The .ep gold line
  // is the slide's real episode status (same source as the v3
  // badge — parseSlides only sets it when the hero alias matches
  // an episode-status pattern; wall-fill cards have none, so no
  // .ep is drawn for them). The whole HTML is inlined as a data:
  // URL (咸鱼's form), no jsLoadingInject / kBannerJs any more.
  // One attribute differs from the 咸鱼 original on purpose: every
  // <img> carries referrerpolicy="no-referrer" — s.tutu.pm returns
  // 403 with ANY Referer, and the rest of this rule (wall, head
  // card) already writes it on every poster img.
  var A=[];
  for(var i=0;i<slides.length&&A.length<8;i++){
    var r=slides[i];
    if(!r.pic){continue;}
    A.push({u:this.detailUrl(r.dir,r.id,r.title,r.pic,r.note),n:r.title,p:r.pic,r:(r.status||'')});
  }
  if(A.length<2){return;}
  var H=[];
  H.push('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>');
  H.push('*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%;overflow:hidden;background:#0b0e12;font-family:-apple-system,"PingFang SC",Roboto,sans-serif}');
  H.push('.w{position:relative;height:100%;overflow:hidden;padding-top:10px}');
  H.push('.bg{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .55s;z-index:0}');
  H.push('.bg img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(16px) brightness(.58);transform:scale(1.18)}');
  H.push('.tr{display:flex;align-items:flex-start;padding-left:12px;will-change:transform;position:relative;z-index:2}');
  H.push('.cd{width:96px;flex:0 0 auto;margin-right:10px;position:relative;text-decoration:none;display:block;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}');
  H.push('.pw{position:relative;width:96px;height:144px;border-radius:8px;overflow:hidden;background:#1a1f27;box-shadow:0 6px 16px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.28);transition:transform .12s ease}');
  H.push('.cd:active .pw{transform:scale(.955)}');
  H.push('.pw img{width:100%;height:100%;object-fit:cover;display:block}');
  H.push('.ep{position:absolute;left:0;right:0;bottom:0;padding:2px 4px 3px;background:linear-gradient(transparent,rgba(0,0,0,.75));font-size:9px;line-height:14px;color:#ffd84d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.nm{margin-top:6px;font-size:11px;line-height:15px;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}');
  H.push('.dg{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;align-items:center;z-index:3}');
  H.push('.dg i{display:block;width:5px;height:5px;margin:0 3px;border-radius:50%;background:rgba(255,255,255,.34);transition:all .25s}');
  H.push('.dg i.on{width:12px;border-radius:3px;background:#ffd84d}');
  H.push('.so{position:absolute;right:10px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}');
  H.push('</style></head><body><div class="w"><div class="bg" id="bg1"><img alt="" referrerpolicy="no-referrer"></div><div class="bg" id="bg2"><img alt="" referrerpolicy="no-referrer"></div><div class="tr" id="tr">');
  for(var i=0;i<A.length;i++){H.push('<a class="cd" data-p="'+this.esc(A[i].p)+'" data-u="'+this.esc(A[i].u)+'" href="'+this.esc(A[i].u)+'" data-t="'+this.esc(A[i].n)+'"><div class="pw"><img src="'+this.esc(A[i].p)+'" alt="" referrerpolicy="no-referrer" onerror="this.style.opacity=0">'+(A[i].r?'<div class="ep">'+this.esc(A[i].r)+'</div>':'')+'</div><div class="nm">'+this.esc(A[i].n)+'</div></a>');}
  H.push('</div><div class="dg" id="dg"></div><div class="so" id="so"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg></div></div><script>');
  H.push('var RN="影视聚合",TN="详情";');
  H.push('var tr=document.getElementById("tr"),dg=document.getElementById("dg"),hold=0;');
  H.push('tr.innerHTML=tr.innerHTML+tr.innerHTML;');
  H.push('function pause(){hold=Date.now()+520}document.addEventListener("touchstart",pause,true);document.addEventListener("mousedown",pause,true);');
  H.push('document.addEventListener("click",function(ev){var t=ev.target;while(t&&t.tagName!="A"){t=t.parentNode}if(!t){return}var u=t.getAttribute("data-u");if(!u){return}ev.preventDefault();ev.stopPropagation();var bu=u.replace("?page=","?rule="+encodeURIComponent(RN)+"&page=");var fr="";var ri=u.indexOf("@rule=");if(ri>=0){fr=u.substring(ri+6);}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:(t.getAttribute("data-t")||TN),url:bu,findRule:fr,group:"",col_type:"movie_3",extra:{}}));return}catch(e2){}}location.href=u;},false);');
  H.push('var soEl=document.getElementById("so");if(soEl){soEl.onclick=function(ev){if(ev&&ev.stopPropagation){ev.stopPropagation();}var b=null;try{b=window.fy_bridge_app||window.fba||null}catch(e1){}if(b&&b.open){try{b.open(JSON.stringify({rule:RN,title:"搜索",url:"hiker://page/so?rule=影视聚合",findRule:"js:$.require(\"csdown\").soPage()",group:"",col_type:"movie_1",extra:{}}));return}catch(e2){}}location.href="hiker://page/so?rule=影视聚合";};}');
  H.push('var N='+A.length+',STEP=106,L=N*STEP,px=0,tgt=-1,ds=[];var b1=document.getElementById("bg1"),b2=document.getElementById("bg2"),bc=1,lbg="",csx=tr.getElementsByTagName("a"),U=[],sq=0;for(var k=0;k<N;k++)U.push(csx[k].getAttribute("data-p")||"");');
  H.push('function sb(k){var u=U[k];if(!u||u===lbg)return;lbg=u;sq++;var my=sq,nx=bc===1?b2:b1,od=bc===1?b1:b2,im=nx.getElementsByTagName("img")[0];im.onload=function(){if(my!==sq)return;nx.style.opacity=1;od.style.opacity=0;bc=bc===1?2:1};im.onerror=function(){if(my===sq)lbg=""};im.src=u}');
  H.push('for(var k=0;k<N;k++){var d=document.createElement("i");d.setAttribute("data-k",k);d.className=k===0?"on":"";dg.appendChild(d);ds.push(d)}');
  H.push('function rd(){tr.style.transform="translate3d(-"+px+"px,0,0)";var c=Math.round(px/STEP)%N;if(c<0)c+=N;for(var k=0;k<N;k++)ds[k].className=k===c?"on":"";sb(c)}');
  H.push('function go(k){tgt=Math.round((px-k*STEP)/L)*L+k*STEP}');
  H.push('for(var k=0;k<N;k++){ds[k].onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();go(parseInt(this.getAttribute("data-k"),10));return false}}');
  H.push('function loop(){if(Date.now()<hold){requestAnimationFrame(loop);return}if(tgt>=0){var d=tgt-px;if(Math.abs(d)<0.6){px=tgt;tgt=-1}else{px+=d*0.16}}else{px+=0.30}if(px>=L)px-=L;if(px<0)px+=L;rd();requestAnimationFrame(loop)}');
  H.push('rd();requestAnimationFrame(loop);');
  H.push('</script></body></html>');
  d.push({col_type:'x5_webview_single',url:'data:text/html;charset=utf-8,'+encodeURIComponent(H.join('')),desc:'192&&list',extra:{showProgress:false,imgLongClick:false}});
},
pushTop:function(d,active){
  for(var i=0;i<this.CATS.length;i++){
    var c=this.CATS[i];
    var act=(active===c.id)||(c.id==='hot'&&String(active||'').indexOf('hot-')===0);
    var url;
    if(c.id==='mv'||c.id==='tv'||c.id==='ac'){url=this.setCat(c.id);}
    else{url=act?'hiker://empty':this.setCat(c.id==='hot'?'hot-mv':c.id);}
    d.push(this.pill(c.n,act,url));
  }
  d.push(this.pill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  d.push(this.pill('♡ 追剧',active==='fav',active==='fav'?'hiker://empty':this.setCat('fav')));
  d.push(this.pill('▶ 看过',active==='hist',active==='hist'?'hiker://empty':this.setCat('hist')));
  // v14: 换线 pill 放在分类行看过后面（用户：放底部不好找，放这里显眼）。
  // 标题带当前域名（m.kzzy.fun / kzzy.fun），点一下切到另一个域名并刷新。
  // v13 的底部换线行已删掉，不留两处。
  d.push(this.pill('🔀 换线：'+this.host().replace('https://',''),false,$('#noLoading#').lazyRule(function(){$.require('csdown').Kzzy.switchHost();refreshPage(false);return 'hiker://empty';})));
  d.push(this.pill('🔍 搜索',false,'hiker://page/so?rule=影视聚合'));
  d.push(this.more());
  d.push({col_type:'blank_block'});
},
pushCatRow:function(d,cat){
  if(String(cat||'').indexOf('hot-')!==0){return;}
  var subs=this.CATS[4].subs;
  for(var i=0;i<subs.length;i++){
    var s=subs[i];
    var act=(s.id===cat);
    d.push(this.pill(s.n,act,act?'hiker://empty':this.setCat(s.id),'sub'));
  }
  d.push(this.more());
  d.push({col_type:'line_blank'});
},
pushHeadCard:function(d,info){
  var acc=this.ACC,acc2=this.ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:15px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:9px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,'+acc2+',#7FE3F5)}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:10px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+this.esc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+this.esc(info.l[j][0])+'</b>'+this.esc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+this.esc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+this.esc(info.p)+'" referrerpolicy="no-referrer" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+this.esc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'168&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsKz,html)}});
},
// v11: intro expand rewritten exactly after 量子资源 LZPro's pushIntro
// (~/workspace/your_files/量子资源-LZPro-解密-可读版.js — decoded:
// the threshold and the preview are 60 chars, not the 100 the
// 看看鸭 rewrite uses). One rich_text row, the whole thing wrapped in
// <small> (the tiny font), "简介：" in #999999, text in #666666; longer
// than 60 chars it shows the first 60 + '…' plus a text_center_1
// toggle row ('‘‘’’ + <small> + ACC2 + 展开全部 ▾ / 收起 ▴, no
// divider line) whose lazyRule flips the per-title myVar and refreshes
// the page. The v10 button (plain text_2, one global 'kz_intro' key)
// is gone; the per-title key is what makes the toggle stick across
// refreshPage. (clean() first: kzzy's detailFor hands back raw HTML,
// LZPro's caller passes already-clean text.)
pushIntro:function(d,syn,id){
  if(!syn){return;}
  syn=this.clean(syn);
  if(!syn){return;}
  var expanded=false;
  try{expanded=getMyVar('kz_intro_'+id,'0')==='1';}catch(e){}
  var isLong=syn.length>60;
  var shown=(isLong&&!expanded)?syn.slice(0,60)+'…':syn;
  d.push({title:'<small><font color="#999999">简介：</font><font color="#666666">'+this.esc(shown)+'</font></small>',col_type:'rich_text',url:'hiker://empty'});
  if(isLong){
    d.push({title:'‘‘’’<small><font color="'+this.ACC2+'">'+(expanded?'收起 ▴':'展开全部 ▾')+'</font></small>',col_type:'text_center_1',extra:{lineVisible:false},url:$('#noLoading#').lazyRule(function(i){try{putMyVar('kz_intro_'+i,getMyVar('kz_intro_'+i,'0')==='1'?'0':'1');}catch(e){}refreshPage(false);return 'hiker://empty';},id)});
  }
},
// Poster wall (v5: col_type movie_3_marquee, like LZPro's own cards().
// Titles stay PLAIN TEXT: 看看剧情 v3/v4 proved on the phone that the
// app never parses HTML in wall titles (movie_3 or marquee) — <font>
// shows literally. LZPro itself uses plain titles in marquee, so the
// wall title size is the app default, same as 量子资源; it cannot be
// forced smaller and no fake "working" markup is left in. The quantum
// screenshot shows an episode status ("更新至第XX集") pressed onto the
// bottom of each poster, but kzzy list cards carry no episode status
// at all — verified live 2026-11-30 and in fixtures: 0 hits for
// 更新至/全N集/第N集/正片/完结 across list/home/hot pages; cards only
// have title, year·region meta, pan/magnet counts and scores. So
// there is nothing honest to overlay; titles stay plain text with the
// meta desc below the title.
wall:function(d,rows,prefix){
  for(var i=0;i<rows.length;i++){
    var r=rows[i];
    if(!r.pic||!r.title){continue;}
    d.push({title:this.esc(r.title),url:this.detailUrl(r.dir,r.id,r.title,r.pic||'',r.note||''),pic:r.pic||'',desc:r.note||'',col_type:'movie_3_marquee',extra:{id:(prefix||'kz')+'_'+i,longClick:[{title:'❤ 加入追剧',js:$.toString(function(it){return $.require('csdown').Kzzy.addFav(it);},{dir:r.dir,id:r.id,title:r.title,pic:r.pic||'',note:r.note||''})}]}});
  }
},
home:function(){
  var d=[];
  try{
    try{setPageTitle('库库光影');}catch(e){}
    var cat=this.curCat();
    var page=1;try{page=parseInt(MY_PAGE,10)||1;}catch(e){}
    var flt=(cat==='mv'||cat==='tv'||cat==='ac')?this.getFilters(cat):{genre:'',year:'',region:'',lang:''};
    var fsig=this.filterSig(cat,flt);
    if(cat==='mv'||cat==='tv'||cat==='ac'){
      // A filter tap refreshes this page; if the app kept the old
      // MY_PAGE, force page 1 for the new filter set. Only when a
      // previous signature exists: on the first render of a cat
      // there is nothing to compare against, so trust MY_PAGE.
      var prevSig=this.getVar('kz_fsig_'+cat,'');
      if(prevSig!==''&&prevSig!==fsig){page=1;}
      try{putMyVar('kz_fsig_'+cat,fsig);}catch(e){}
    }
    if(cat==='fav'||cat==='hist'){
      this.pushTop(d,cat);
      var list=this.store(cat==='fav'?'kz_fav':'kz_hist');
      if(!list.length){d.push({title:cat==='fav'?'追剧还是空的，长按海报或点详情里的 ♡ 追剧加入':'还没打开过资源，点详情里的网盘或磁力条目会记在这里',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,list,cat);}
      d.push(this.footer());
      try{setResult(d);}catch(e){}
      return d;
    }
    var res=this.listFor(cat,page);
    if(!res){
      this.pushTop(d,cat);
      d.push({title:'这个分类的接口没连上，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    if(res.blocked){
      this.pushTop(d,cat);
      if(res.blocked==='verify'){
        d.push({title:'库库光影的验证没通过，点这里用浏览器打开',col_type:'text_1',url:'web://'+this.host()+'/father'});
        d.push({title:'站方验证要过一道人机验证，规则在手机上解不开（验证凭证只存在浏览器里），点上面在网页里看',col_type:'text_center_1',url:'javascript:;'});
      }else{
        d.push({title:'这个分类暂时打不开，换个分类试试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    var seenKey='kz_seen_'+cat+'_'+this.hash(fsig);
    var seenIds=[];
    try{var sv=this.getVar(seenKey,'');if(sv){seenIds=sv.split(',');}}catch(e){}
    if(page===1){seenIds=[];}
    var fresh=[];
    for(var fi=0;fi<res.items.length;fi++){
      var fid=res.items[fi].dir+'/'+res.items[fi].id;
      if(seenIds.indexOf(fid)<0){fresh.push(res.items[fi]);seenIds.push(fid);}
    }
    if(seenIds.length>1200){seenIds=seenIds.slice(seenIds.length-1200);}
    try{putMyVar(seenKey,seenIds.join(','));}catch(e){}
    res.items=fresh;
    var isLast=false;
    if(res.pages&&res.pages>0){isLast=(page>=res.pages);}
    else if(typeof res.hasNext!=='undefined'){isLast=!res.hasNext;}
    else{isLast=(res.items.length===0);}
    if(page===1){
      // v5: banner only on 最新 (quantum style — LZPro home only
      // pushBanner when channel==='new'). On 电影/剧集/动漫/热门 the
      // carousel collapses away; back on 最新 it comes back.
      if(cat==='new'&&res.items.length>=2){this.pushBanner(d,this.bannerSlides(res));}
      this.pushTop(d,cat);
      this.pushCatRow(d,cat);
      if(this.getVar('kz_fopen','')===cat){this.pushFilterRows(d,cat,flt,res.filters||{});}
      if(cat==='new'){d.push({title:this.totalText('共 '+res.total+' 部 · 按更新时间'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else if(cat.indexOf('hot-')===0){d.push({title:this.totalText('共 '+res.total+' 部 · 热门'),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      else{
        var tl=this.totalLine(flt,res.pages);
        if(tl){d.push({title:this.totalText(tl),col_type:'text_1',url:'javascript:;',extra:{lineVisible:false}});}
      }
      if(!res.items.length){d.push({title:'这个分类下没有片子，换个分类试试',col_type:'text_center_1',url:'javascript:;'});}
      else{this.wall(d,res.items,cat+'_'+page);}
      if(isLast){d.push(this.footer());}
    }else{
      if(!res.items.length){d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});}
      else{
        this.wall(d,res.items,cat+'_'+page);
        if(isLast){d.push(this.footer());}
      }
    }
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
detail:function(){
  var d=[];
  try{
    var dir=this.qs('dir'),id=this.qs('id');
    var title=this.qs('title'),pic=this.qs('pic'),note=this.qs('note');
    try{setPageTitle('');}catch(e){}
    // Reset tab/pan/intro only when entering a DIFFERENT title, so
    // tapping a tab pill (which refreshes this same detail page)
    // does not lose the selection.
    var curDet=dir+'/'+id;
    if(this.getVar('kz_lastdet','')!==curDet){
      try{putMyVar('kz_lastdet',curDet);putMyVar('kz_tab','pan');putMyVar('kz_pan','');}catch(e){}
    }
    d.push({col_type:'blank_block'});
    if(!dir||!id){
      d.push({title:'没找到这部片子，返回再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var det=this.detailFor(dir,id,title,pic,note);
    if(!det||det.blocked){
      if(det&&det.blocked==='verify'){
        d.push({title:'库库光影的验证没通过，规则抓不到详情',col_type:'text_center_1',url:'javascript:;'});
        d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(dir,id)});
      }else{
        d.push({title:'没抓到详情，请稍后重试',col_type:'text_center_1',url:'javascript:;'});
      }
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      try{setResult(d);}catch(e){}
      return d;
    }
    title=det.title||title;pic=det.pic||pic;note=det.note||note;
    this.pushHeadCard(d,{t:title,p:pic,b:det.badges||[],l:det.infos||[]});
    var favs=this.store('kz_fav'),isFav=false;
    for(var fi=0;fi<favs.length;fi++){if(favs[fi].dir===dir&&String(favs[fi].id)===String(id)){isFav=true;break;}}
    d.push({title:isFav?'““””<small><font color="'+this.ACC+'">♥ 已追剧</font></small>':'““””<small>♡ 追剧</small>',col_type:'text_2',url:$('#noLoading#').lazyRule(function(a,b,c,e,f){return $.require('csdown').Kzzy.toggleFav(a,b,c,e,f);},dir,id,title,pic,note)});
    d.push({title:'““””<small>🌐 在网站打开</small>',col_type:'text_2',url:this.detailPageUrl(dir,id)});
    if(det.actor){d.push({title:'‘‘’’<small><font color=#888888>主演：'+this.esc(det.actor.split(/[\s,，、\/]+/).filter(function(x){return x;}).slice(0,8).join(' / '))+'</font></small>',col_type:'text_1',url:'javascript:;'});}
    this.pushIntro(d,det.intro||'',id);
    if(det.seasons&&det.seasons.length>1){
      d.push({title:'‘‘’’<font color="'+this.ACC+'">▍</font><small><b>季数</b></small>',col_type:'text_1',url:'hiker://empty'});
      for(var si2=0;si2<det.seasons.length;si2++){
        var sn=det.seasons[si2];
        d.push(this.pill(sn.name,sn.cur,sn.cur?'hiker://empty':this.detailUrl(sn.dir,sn.id,sn.name,'',''),'sub'));
      }
      d.push({col_type:'line_blank'});
    }
    var res=det.res;
    if(!res){
      d.push({title:'资源列表没抓到，点下面重新加载',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:this.detailPageUrl(dir,id)});
    }else{
      var pan=res.pan||[],mag=res.mag||[];
      var tab=this.getVar('kz_tab','pan');
      if(tab!=='pan'&&tab!=='magnet'){tab='pan';}
      if(tab==='pan'&&!pan.length&&mag.length){tab='magnet';}
      if(tab==='magnet'&&!mag.length&&pan.length){tab='pan';}
      d.push(this.pill('网盘资源（'+pan.length+'）',tab==='pan',tab==='pan'?'hiker://empty':this.setTab('pan'),'sub'));
      d.push(this.pill('磁力下载（'+mag.length+'）',tab==='magnet',tab==='magnet'?'hiker://empty':this.setTab('magnet'),'sub'));
      d.push({col_type:'line_blank'});
      if(tab==='pan'){
        if(!pan.length){
          d.push({title:'‘‘’’<small>这个片子暂无网盘资源</small>',col_type:'text_center_1',url:'javascript:;'});
        }else{
          var groups=this.groupPan(pan);
          var gname=this.getVar('kz_pan','');
          var gidx=0;
          for(var gi=0;gi<groups.length;gi++){if(groups[gi].name===gname){gidx=gi;break;}}
          for(var gj=0;gj<groups.length;gj++){
            var g=groups[gj];
            d.push(this.pill(g.name+'（'+g.items.length+'）',gj===gidx,gj===gidx?'hiker://empty':this.setPan(g.name),'sub'));
          }
          d.push({col_type:'line_blank'});
          var items=groups[gidx].items;
          for(var pi=0;pi<items.length;pi++){
            var it=items[pi];
            var pidx=pan.indexOf(it);
            var ptitle=(it.is_owner?'[推荐] ':'')+(it.title||'未命名资源');
            var pdesc=(it.pan||'网盘')+(it.time?(' · '+it.time):'')+(it.user?(' · '+it.user):'');
            if(it.code){pdesc+=(' · 提取码 '+it.code);}
            d.push({title:'‘‘’’<small>'+this.esc(ptitle)+'</small>',desc:pdesc,col_type:'text_1',url:this.resUrl(dir,id,'pan',pidx,it.title,pic)});
          }
        }
      }else{
        if(!mag.length){
          d.push({title:'‘‘’’<small>这个片子暂无磁力资源</small>',col_type:'text_center_1',url:'javascript:;'});
        }else{
          for(var mi=0;mi<mag.length;mi++){
            var mt=mag[mi];
            var mdesc='';
            if(mt.size){mdesc+=mt.size;}
            if(mt.seeders>0){mdesc+=(mdesc?' · ':'')+'做种 '+mt.seeders;}
            if(mt.time){mdesc+=(mdesc?' · ':'')+mt.time;}
            d.push({title:'‘‘’’<small>'+this.esc(mt.title||'未命名种子')+'</small>',desc:mdesc,col_type:'text_1',url:this.resUrl(dir,id,'magnet',mi,mt.title,pic)});
          }
        }
      }
    }
    d.push({title:'‘‘’’<small>本站只提供网盘和磁力资源，没有在线播放 · 点条目查看链接和提取码</small>',col_type:'text_center_1',url:'javascript:;'});
    d.push({title:'‘‘’’<small><font color=#D0D0D0>— 到底啦 —</font></small>',col_type:'text_center_1',url:'javascript:;'});
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
resPage:function(){
  var d=[];
  try{
    var dir=this.qs('dir'),id=this.qs('id'),type=this.qs('type'),idx=parseInt(this.qs('idx'),10)||0;
    var title=this.qs('title'),pic=this.qs('pic');
    try{setPageTitle('');}catch(e){}
    d.push({col_type:'blank_block'});
    var detUrl=this.detailPageUrl(dir,id);
    if(!dir||!id||!type){
      d.push({title:'这条资源打不开了，返回详情页再试一次',col_type:'text_center_1',url:'javascript:;'});
      try{setResult(d);}catch(e){}
      return d;
    }
    var res=this.resources(dir,id);
    if(!res){
      d.push({title:'资源列表没抓到，点下面重新加载',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↻ 重新加载',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
      d.push({title:'🌐 用网页打开详情页',col_type:'text_center_1',url:detUrl});
      try{setResult(d);}catch(e){}
      return d;
    }
    var list=(type==='magnet')?res.mag:res.pan;
    var it=list[idx]||null;
    if(!it&&title){
      for(var i=0;i<list.length;i++){if(list[i].title===title){it=list[i];idx=i;break;}}
    }
    if(!it){
      d.push({title:'这条资源找不到了，返回详情页重新进一次',col_type:'text_center_1',url:'javascript:;'});
      d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(dir,id,title,'','')});
      try{setResult(d);}catch(e){}
      return d;
    }
    this.recordHist(dir,id,title,pic);
    d.push({title:this.esc(it.title||title||'未命名资源'),col_type:'text_1',url:'javascript:;'});
    if(type==='magnet'){
      var mdesc='';
      if(it.size){mdesc+='大小 '+it.size;}
      if(it.seeders>0){mdesc+=(mdesc?' · ':'')+'做种 '+it.seeders;}
      if(it.time){mdesc+=(mdesc?' · ':'')+it.time;}
      if(mdesc){d.push({title:mdesc,col_type:'text_1',url:'javascript:;'});}
      d.push({title:'磁力链接：'+it.magnet,col_type:'text_1',url:'javascript:;'});
      // v7 magnet jumps (same hasRule pattern as the pan jumps above):
      // 迅雷, 光鸭云盘, PikPak — all three entry formats verified in
      // the rule files the user sent (see magnetJumps); the v6 待接
      // note row is deleted.
      var mj=this.magnetJumps(it.magnet);
      for(var ji2=0;ji2<mj.length;ji2++){
        var m2=mj[ji2];
        if(this.hasRule(m2.rule)){
          d.push({title:m2.label,col_type:'text_1',url:m2.jump});
        }else{
          d.push({title:'想直接跳转'+m2.pan+'，需先装'+m2.rule+'规则',col_type:'text_center_1',url:'javascript:;'});
        }
      }
      d.push({title:'🧲 打开磁力链接',col_type:'text_1',url:it.magnet});
      d.push({title:'点上面用下载工具打开；打不开就长按复制链接，粘贴到下载工具里',col_type:'text_center_1',url:'javascript:;'});
    }else{
      d.push({title:'网盘：'+(it.pan||'网盘'),col_type:'text_1',url:'javascript:;'});
      var full=this.appendCode(it.url,it.code);
      d.push({title:'链接：'+full,col_type:'text_1',url:'javascript:;'});
      if(it.code){d.push({title:'提取码：'+it.code,col_type:'text_1',url:'javascript:;'});}
      if(it.user){d.push({title:'分享者：'+it.user,col_type:'text_1',url:'javascript:;'});}
      if(it.time){d.push({title:'分享时间：'+it.time,col_type:'text_1',url:'javascript:;'});}
      var ji=this.jumpInfo(full,it.code||'');
      if(ji){
        if(this.hasRule(ji.rule)){
          d.push({title:ji.label,col_type:'text_1',url:ji.jump});
        }else{
          d.push({title:'想直接跳转'+ji.pan+'，需先装'+ji.rule+'规则',col_type:'text_center_1',url:'javascript:;'});
        }
      }
      d.push({title:'🌐 打开网盘链接',col_type:'text_1',url:full});
      d.push({title:'在网盘页里打开，转存到自己的盘；提取码在上面',col_type:'text_center_1',url:'javascript:;'});
    }
    d.push({title:'↺ 返回详情页',col_type:'text_center_1',url:this.detailUrl(dir,id,title,'','')});
    d.push(this.footer());
    try{setResult(d);}catch(e){}
    return d;
  }catch(e){try{setResult(this.tip('出错了：'+e.message));}catch(e2){}return [];}
},
},
    Lz: {'NAME':'量子资源','BLOCK':["伦理", "倫理", "两性", "写真", "擦边", "里番", "公告", "头条", "资讯", "三级", "有声", "福利", "偷拍", "自拍", "强奸", "乱伦", "无码", "有码"],'UA':'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36','ACC':'#6C5CE7','ACC2':'#00B8D9','SOFT':'#ECE9FF','COLORS':['#6C5CE7','#00B8D9','#FF7A45','#2ECC9A','#FF5E9C','#F4B400','#3D8BFF'],'CATS':[{'n':'最新','v':'new'},{'n':'电影','v':'1'},{'n':'剧集','v':'2'},{'n':'综艺','v':'3'},{'n':'动漫','v':'4'},{'n':'短剧','v':'46'},{'n':'漫剧','v':'52'},{'n':'解说','v':'35'},{'n':'体育','v':'36'},{'n':'追剧','v':'fav'},{'n':'看过','v':'hist'}],'SUBS':{"1": [["动作", 6], ["喜剧", 7], ["爱情", 8], ["科幻", 9], ["恐怖", 10], ["剧情", 11], ["战争", 12], ["动画", 49], ["纪录", 20], ["预告", 45]], "2": [["国产", 13], ["港剧", 14], ["台剧", 21], ["韩剧", 15], ["日剧", 22], ["欧美", 16], ["泰剧", 24], ["海外", 23]], "3": [["大陆", 25], ["港台", 26], ["日韩", 27], ["欧美", 28]], "4": [["国产", 29], ["日韩", 30], ["欧美", 31], ["港台", 32], ["海外", 33]], "36": [["足球", 37], ["篮球", 38], ["网球", 39], ["斯诺克", 40]]},'LINE_NAME':{'lzm3u8':'量子m3u8','liangzi':'量子云播','http':'MP4直链'},'LINE_ORDER':{'lzm3u8':0x0,'http':0x1,'liangzi':0x2},'FACES':['(๑•̀ㅂ•́)و✧','(｡･ω･｡)','( •̀ ω •́ )y','(*´▽`*)','ヾ(≧▽≦*)o','(=^･ω･^=)','(●\x27◡'+'\x27●)','╰(*°▽°*)╯'],'face':function(_0x25b6e6){return this['FACES'][(_0x25b6e6||0xb1b*-0x1+-0x3d3*0x5+0x1e3a)%this['FACES']['length']];},'esc':function(_0x1daf99){return String(_0x1daf99==null?'':_0x1daf99)['replace'](/&/g,'&amp;')['replace'](/</g,'&lt;')['replace'](/>/g,'&gt;');},'clean':function(_0x2381fe){return String(_0x2381fe==null?'':_0x2381fe)['replace'](/<br\s*\/?>/gi,'\x0a')['replace'](/<[^>]+>/g,'')['replace'](/&nbsp;/g,' ')['replace'](/&amp;/g,'&')['replace'](/&lt;/g,'<')['replace'](/&gt;/g,'>')['replace'](/&quot;/g,'\x22')['replace'](/&#39;/g,'\x27')['replace'](/[　\s]+/g,' ')['trim']();},'qs':function(_0x224f73){var _0x3acbd8=String(typeof MY_URL!=='undefined'?MY_URL:'')['match'](new RegExp('[?&#]'+_0x224f73+('=([^&#]*)')));if(!_0x3acbd8)return'';try{return decodeURIComponent(_0x3acbd8[-0x16f0*0x1+0x21f+0x14d2]);}catch(_0x401aff){return _0x3acbd8[0x49*0x3d+-0xed8+-0x28c];}},'tip':function(_0x50dc07,_0x2a0d85){return[{'title':'‘‘’’<font color=#999999>'+this['esc'](_0x50dc07)+'　'+this['face'](_0x2a0d85)+('</font>'),'col_type':'text_center_1','url':'hiker://empty','extra':{'lineVisible':![]}}];},'saveStore':function(k,a){try{setItem(k,JSON['stringify'](a));}catch(e){}},'store':function(_0x2e2392){try{var _0x47ee38=JSON['parse'](getItem(_0x2e2392,'[]'));return _0x47ee38 instanceof Array?_0x47ee38:[];}catch(_0x12f6f5){return[];}},'concatInto':function(_0x4e2915,_0x2470d2){for(var _0x18c239=0x739*0x1+0x1c*-0x13a+0x1b1f*0x1;_0x18c239<_0x2470d2['length'];_0x18c239++)_0x4e2915['push'](_0x2470d2[_0x18c239]);return _0x4e2915;},'ruleName':function(){return this['NAME'];},'hosts':function(){return['https://cj.lziplayer.com','https://cj.lziapi.com','https://cj.lzcaiji.com'];},'host':function(){var _0x293e52=getItem('lz_host','');return _0x293e52||this['hosts']()[-0x1b2a+0x71*-0x3d+-0x3d*-0xe3];},'api':function(_0x4cd0ae){var _0x20c390=[];for(var _0x2495a4 in _0x4cd0ae)if(_0x4cd0ae[_0x2495a4]!==''&&_0x4cd0ae[_0x2495a4]!=null)_0x20c390['push'](_0x2495a4+'='+encodeURIComponent(_0x4cd0ae[_0x2495a4]));var _0x109370=this['host']()+('/api.php/provide/vod/?')+_0x20c390['join']('&'),_0x406792='';try{_0x406792=fetch(_0x109370,{'headers':{'User-Agent':this['UA']},'timeout':0x2ee0});}catch(_0x3be8e0){_0x406792='';}var _0xd7f212=null;try{_0xd7f212=JSON['parse'](_0x406792);}catch(_0x2dcb0b){_0xd7f212=null;}if(!_0xd7f212||!_0xd7f212['list']){var _0x27834b=this['hosts'](),_0x20a073=this['host']();for(var _0x102efd=0x1*-0xa0+-0x1*0x24d9+0x2579;_0x102efd<_0x27834b['length'];_0x102efd++){if(_0x27834b[_0x102efd]===_0x20a073)continue;try{var _0x441194=fetch(_0x27834b[_0x102efd]+('/api.php/provide/vod/?')+_0x20c390['join']('&'),{'headers':{'User-Agent':this['UA']},'timeout':0x2710}),_0x44047d=JSON['parse'](_0x441194);if(_0x44047d&&_0x44047d['list'])return setItem('lz_host',_0x27834b[_0x102efd]),_0x44047d;}catch(_0x10af29){}}return{'list':[],'pagecount':0x0,'total':0x0,'_err':0x1};}return _0xd7f212;},'hostMenu':function(){var _0x307ae9=this['hosts'](),_0x3e1ce9=this['host']();return $(_0x307ae9['map'](function(_0x1a778f){return(_0x1a778f===_0x3e1ce9?'✓ ':'')+_0x1a778f['replace'](/^https:\/\//,'');}),0x1*-0x781+-0x11ff+0x1981,'换个接口入口')['select'](function(){return setItem('lz_host','https://'+input['replace'](/^✓ /,'')),refreshPage(![]),'toast://已切换到 '+input['replace'](/^✓ /,'');});},'img':function(_0x24a04d){_0x24a04d=String(_0x24a04d||'');if(!_0x24a04d)return this['placeholder']();if(_0x24a04d['indexOf']('//')===0x1157+0x42e*-0x1+0x3*-0x463)_0x24a04d='https:'+_0x24a04d;return _0x24a04d;},'placeholder':function(){var _0x2ccffc='hiker://files/rules/csdown/poster_lz.svg';try{if(!fileExist(_0x2ccffc))writeFile(_0x2ccffc,'<svg xml'+'ns=\x22'+'http://www.w3.org/2000/s'+'vg\x22 '+'widt'+'h=\x223'+'00\x22 '+'heig'+'ht=\x22'+'420\x22'+'><defs><linearGradient i'+'d=\x22g'+'\x22 x1'+'=\x220\x22'+' y1='+'\x220\x22 '+'x2=\x22'+'1\x22 y'+'2=\x221'+'\x22>'+('<stop offset'+'=\x220\x22'+' stop-color='+'\x22#EC'+'E9FF'+'\x22/><'+'stop offset='+'\x221\x22 '+'stop-col'+'or=\x22'+'#6C5'+'CE7\x22'+'/></linearGradient></defs><rect widt'+'h=\x223'+'00\x22 '+'heig'+'ht=\x22'+'420\x22'+' fil'+'l=\x22u'+'rl(#'+'g)\x22/'+'>')+('<text x='+'\x22150'+'\x22 y='+'\x22215'+'\x22 fo'+'nt-size='+'\x2246\x22'+' font-weight'+'=\x22bo'+'ld\x22 '+'text-anchor='+'\x22mid'+'dle\x22'+' fil'+'l=\x22#'+'ffff'+'ff\x22>'+'量子</text><text x'+'=\x2215'+'0\x22 y'+'=\x2226'+'2\x22 f'+'ont-size'+'=\x2222'+'\x22 te'+'xt-ancho'+'r=\x22m'+'iddl'+'e\x22 f'+'ill='+'\x22#ff'+'ffff'+'\x22>资源'+'</text></svg>'));}catch(_0x48f6eb){}return _0x2ccffc;},'row':function(_0xa6ad50){return{'id':String(_0xa6ad50['vod_id']),'title':this['clean'](_0xa6ad50['vod_name']),'pic':_0xa6ad50['vod_pic']||'','note':this['clean'](_0xa6ad50['vod_remarks']||''),'type':_0xa6ad50['type_name']||'','year':_0xa6ad50['vod_year']&&_0xa6ad50['vod_year']!=='0'?String(_0xa6ad50['vod_year']):'','area':this['clean'](_0xa6ad50['vod_area']||''),'time':String(_0xa6ad50['vod_time']||'')['slice'](-0xe57+-0x1dc5+-0x4f*-0x8f,0x1*-0xaa9+0x25bf+-0x481*0x6),'actor':this['clean'](_0xa6ad50['vod_actor']||'')['replace'](/,+$/,'')};},'rows':function(_0x157933){var _0x518814=[];for(var _0x5a0197=0;_0x5a0197<(_0x157933||[])['length'];_0x5a0197++){var _0x5a0198=_0x157933[_0x5a0197];if(this['isBlocked'](_0x5a0198))continue;_0x518814['push'](this['row'](_0x5a0198));}return _0x518814;},'detailUrl':function(_0xc9fde7,_0x1db50c){return 'hiker://empty?page=fypage&id='+encodeURIComponent(_0xc9fde7)+'&title='+encodeURIComponent(_0x1db50c||'')+'#noHistory#@rule=js:$.require("csdown").detail("lz")';},'cards':function(_0x228008,_0x33e1f3,_0x20c0ca){var _0x70dc02=[];for(var _0x878bf8=0x1*0xbe9+0x697*-0x3+0x1f7*0x4;_0x878bf8<_0x228008['length'];_0x878bf8++){var _0x7c05df=_0x228008[_0x878bf8],_0x4704c3=_0x7c05df['note']||'';if(_0x33e1f3==='movie_1_vertical_pic')_0x4704c3=[_0x7c05df['type'],_0x7c05df['year'],_0x7c05df['area'],_0x7c05df['note']]['filter'](function(_0x5f06d8){return _0x5f06d8;})['join'](' · ')+(_0x7c05df['actor']?'\x0a'+_0x7c05df['actor']['split'](',')['slice'](0x1*0xe79+0x1d*0x4e+0x27*-0x99,-0x6ef+0x1fb4+0x18c1*-0x1)['join'](' '):'')+(_0x7c05df['time']?'\x0a更新 '+_0x7c05df['time']:'');_0x70dc02['push']({'title':_0x7c05df['title'],'desc':_0x4704c3,'img':this['img'](_0x7c05df['pic']),'url':this['detailUrl'](_0x7c05df['id'],_0x7c05df['title']),'col_type':_0x33e1f3||'movie_3_marquee','extra':{'id':(_0x20c0ca||'lz')+'_'+_0x7c05df['id']+'_'+_0x878bf8,'pageTitle':_0x7c05df['title'],'inheritTitle':![],'longClick':[{'title':'❤ 加入追剧','js':$['toString'](function(_0x2a0ddd){return $['require']('csdown')['Lz']['addFav'](_0x2a0ddd);},{'id':_0x7c05df['id'],'title':_0x7c05df['title'],'pic':_0x7c05df['pic'],'note':_0x7c05df['note']||''})}]}});}return _0x70dc02;},'head':function(_0xafc95d,_0x1c85e3,_0x51d9cd){return{'title':'‘‘’’<font color='+(_0x1c85e3||this['ACC'])+('>▍</font><small><b>')+this['esc'](_0xafc95d)+('</b></small>')+(_0x51d9cd?'　<small><font color=#BBBBBB>'+this['esc'](_0x51d9cd)+('</font></small>'):''),'col_type':'text_1','url':'hiker://empty','extra':{'lineVisible':![]}};},'pill':function(_0x21138f,_0x33da78,_0x2019d6,_0x5ee8a9){var _0x13e24c=_0x33da78?'#FFFFFF':'#555555',_0xabe795=_0x33da78?this['ACC']:'#F2F3F5';return _0x5ee8a9==='label'&&(_0x13e24c='#26262b',_0xabe795='#FFFFFF'),_0x5ee8a9==='tog'&&(_0x13e24c='#26262b',_0xabe795=this['SOFT']),{'title':'““””<b><font col'+'or=\x22'+_0x13e24c+('\x22><f'+'ont size'+'=\x221\x22'+'><small><small>')+this['esc'](_0x21138f)+('</small></small></font></font></b>'),'col_type':'scroll_button','url':_0x2019d6||'hiker://empty','extra':{'backgroundColor':_0xabe795}};},'pillSm':function(_0x5d6b04,_0x2b7bc7,_0x4f1642){var _0x348a86=_0x2b7bc7?'#FFFFFF':'#555555',_0x12e061=_0x2b7bc7?this['ACC2']:'#F2F3F5';return{'title':'““””<font color='+'\x22'+_0x348a86+('\x22><f'+'ont size'+'=\x221\x22'+'><small><small><small>')+this['esc'](_0x5d6b04)+('</small></small></small></font></font>'),'col_type':'scroll_button','url':_0x4f1642||'hiker://empty','extra':{'backgroundColor':_0x12e061}};},'setVar':function(_0x9e54c0,_0x38ad4e){return $('#noLoading#')['lazyRule'](function(_0xc8f49a,_0x4b3885){return putMyVar(_0xc8f49a,_0x4b3885),refreshPage(![]),'hiker://empty';},_0x9e54c0,String(_0x38ad4e));},'channel':function(){var _0x5a341d=getMyVar('lz_ch','new');for(var _0x32e89e=0x25*0xc1+-0x1*-0xddb+-0x29c0;_0x32e89e<this['CATS']['length'];_0x32e89e++)if(this['CATS'][_0x32e89e]['v']===_0x5a341d)return _0x5a341d;return'new';},'pushTop':function(_0x59e002,_0x589684){_0x59e002['push'](this['pill']('⇤ 选站',!1,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));for(var _0x152b66=-0xd*0x147+0x199*-0x7+0x1bca;_0x152b66<this['CATS']['length'];_0x152b66++){var _0x2bfd45=this['CATS'][_0x152b66],_0x25c34b=_0x2bfd45['v']===_0x589684;_0x59e002['push'](this['pill'](_0x2bfd45['n'],_0x25c34b,_0x25c34b?'hiker://empty':this['setCh'](_0x2bfd45['v'])));}_0x59e002['push'](this['pill']('🔍 搜索',![],'hiker://page/so?rule=影视聚合')),_0x59e002['push'](this['pill']('🌐 换线',![],$('#noLoading#')['lazyRule'](function(){return $['require']('csdown')['Lz']['hostMenu']();}))),_0x59e002['push']({'col_type':'blank_block'});},'pushBanner':function(_0x1692f2,_0x15b2a0){var _0x5f2e0a=[],_0x416b2d='影视聚合';for(var _0x35f249=-0x32b*0x9+-0xf*0xb5+0x271e;_0x35f249<_0x15b2a0['length']&&_0x5f2e0a['length']<0x6f*-0x1+-0x59*-0x19+-0x27*0x36;_0x35f249++){var _0x55f2f0=_0x15b2a0[_0x35f249];if(!_0x55f2f0['pic'])continue;_0x5f2e0a['push']({'t':_0x55f2f0['title'],'s':[_0x55f2f0['type'],_0x55f2f0['note']]['filter'](function(_0x34531d){return _0x34531d;})['join'](' · ')||'新片','p':_0x55f2f0['pic'],'r':_0x416b2d,'u':this['detailUrl'](_0x55f2f0['id'],_0x55f2f0['title'])});}if(_0x5f2e0a['length']<-0x11*-0x2e+0x20fa+-0x2405)return;var _0x4e1e63=this['ACC'],_0x3d0f70=[];_0x3d0f70['push']('<meta charse'+'t=\x22u'+'tf-8'+'\x22><m'+'eta name'+'=\x22vi'+'ewpo'+'rt\x22 '+'content='+'\x22wid'+'th=device-width,initial-scale=1,user-scalable=no'+'\x22>'),_0x3d0f70['push']('<style>*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:transparent;font-family:-apple-syst'+'em,\x22'+'PingFang'+' SC\x22'+',sans-serif}'),_0x3d0f70['push']('.stage{position:relative;height:100%;overflow:hidden;perspective:900px}'),_0x3d0f70['push']('.card{position:absolute;left:50%;top:6px;width:42%;height:212px;margin-left:-21%;border-radius:12px;overflow:hidden;background:#ECE9FF;box-shadow:0 10px 24px rgba(0,0,0,.4);transition:transform .45s cubic-bezier(.22,.61,.36,1),opacity .45s;opacity:0;backface-visibility:hidden}'),_0x3d0f70['push']('.card img{width:100%;height:100%;object-fit:cover;display:block}'),_0x3d0f70['push']('.card:after{content:'+'\x22\x22;p'+'osition:absolute;left:0;right:0;bottom:0;height:80px;background:linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,0))}'),_0x3d0f70['push']('.cap{position:absolute;left:8px;right:8px;bottom:8px;z-index:2}.cap b{display:block;color:#fff;font-size:13.5px;font-weight:800;text-shadow:0 1px 4px rgba(0,0,0,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'),_0x3d0f70['push']('.cap i{display:inline-block;max-width:100%;margin-top:4px;padding:0 6px;border-radius:8px;background:'+_0x4e1e63+(';color:#fff;font-style:normal;font-size:10px;line-height:1.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}')),_0x3d0f70['push']('.dots{position:absolute;left:0;right:0;bottom:0;text-align:center;height:8px;line-height:8px}.dots span{display:inline-block;width:5px;height:5px;margin:0 3px;border-radius:3px;background:rgba(150,150,150,.45);transition:all .3s}.dots span.on{width:14px;background:'+_0x4e1e63+'}'),_0x3d0f70['push']('.so{position:absolute;right:12px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}'),_0x3d0f70['push']('</style><div cla'+'ss=\x22'+'stag'+'e\x22 i'+'d=\x22s'+'tage'+'\x22></'+'div><div cla'+'ss=\x22'+'dots'+'\x22 id'+'=\x22do'+'ts\x22>'+'</div><div class'+'=\x22so'+'\x22 id'+'=\x22so'+'\x22><s'+'vg width'+'=\x2217'+'\x22 he'+'ight'+'=\x2217'+'\x22 vi'+'ewBo'+'x=\x220'+' 0 24 24'+'\x22 fi'+'ll=\x22'+'none'+'\x22 st'+'roke'+'=\x22#f'+'ff\x22 '+'stroke-width'+'=\x222.'+'6\x22 s'+'troke-lineca'+'p=\x22r'+'ound'+'\x22><c'+'ircle cx'+'=\x2211'+'\x22 cy'+'=\x2211'+'\x22 r='+'\x227\x22/'+'><path d'+'=\x22M2'+'0 20l-3.6-3.'+'6\x22/>'+'</svg></div>'),_0x1692f2['push']({'url':'about:blank#autoCache#','desc':'236&&list','col_type':'x5_webview_single','extra':{'jsLoadingInject':!![],'js':$['toString'](function(_0x37376e,_0x1bf2e5,_0x3141ac){if(window['__lzBan'])return;window['__lzBan']=-0x19d5*-0x1+0x21c4+-0x1dcc*0x2,document['documentElement']['innerHTML']=_0x37376e;var _0x5a31ba=[];try{_0x5a31ba=JSON['parse'](_0x1bf2e5||'[]');}catch(_0x3920e4){}if(!_0x5a31ba||!_0x5a31ba['length'])return;var _0xbafbd4=document['getElementById']('stage'),_0x191873=document['getElementById']('dots');if(!_0xbafbd4)return;var _0x5dd86b=_0x5a31ba['length'],_0x3931a1=-0x153e*0x1+0x12c5+0x279,_0x47d265=[],_0x3d8e63=[],_0xdf33c7,_0x168920=null,_0x192fc2=null,_0x4bf0a0=![];function _0xb7836a(_0x77a40){return String(_0x77a40==null?'':_0x77a40)['replace'](/&/g,'&amp;')['replace'](/</g,'&lt;')['replace'](/>/g,'&gt;')['replace'](/"/g,'&quot;');}function _0x5dabfa(_0xa4f399){var _0x37f99b=String(_0xa4f399['u']||''),_0x3424ce=String(_0xa4f399['t']||'详情');if(!_0x37f99b)return;var _0xfr='';var _0xri=_0x37f99b['indexOf']('@rule=');if(_0xri>=0x0){_0xfr=_0x37f99b['substring'](_0xri+0x6);}var _0x37bad2=typeof fy_bridge_app!=='undefined'&&fy_bridge_app?fy_bridge_app:typeof fba!=='undefined'&&fba?fba:null;var _0xbu=_0x37f99b['indexOf']('hiker://')===0x0?_0x37f99b['replace']('?page=','?rule='+encodeURIComponent('影视聚合')+'&page='):_0x37f99b;if(_0x37bad2&&_0x37bad2['open'])try{_0x37bad2['open'](JSON['stringify']({'rule':'影视聚合','title':_0x3424ce,'url':_0xbu,'findRule':_0xfr,'group':'','col_type':'movie_3','extra':{}}));return;}catch(_0x389497){}location.href=_0x37f99b;}var _0x2ac26c=document['getElementById']('so');if(_0x2ac26c)_0x2ac26c['onclick']=function(_0x5de5b9){if(_0x5de5b9&&_0x5de5b9['stopPropagation'])_0x5de5b9['stopPropagation']();_0x5dabfa({'t':'搜索','u':_0x3141ac,'r':(_0x5a31ba[0xadb*-0x2+-0x1133*-0x2+-0x70*0x1d]||{})['r']});};for(_0xdf33c7=0x139a+-0xb*-0x305+-0x34d1;_0xdf33c7<_0x5dd86b;_0xdf33c7++){(function(_0x247a69){var _0x4f04c1=document['createElement']('div');_0x4f04c1['className']='card',_0x4f04c1['innerHTML']='<img src'+'=\x22'+_0xb7836a(_0x247a69['p'])+('\x22 al'+'t=\x22\x22'+' referrerpolicy='+'\x22no-'+'referrer'+'\x22 on'+'erro'+'r=\x22t'+'his.style.opacit'+'y=0\x22'+'><div class='+'\x22cap'+'\x22><b'+'>')+_0xb7836a(_0x247a69['t'])+('</b><i>')+_0xb7836a(_0x247a69['s'])+('</i></div>'),_0x4f04c1['onclick']=function(){if(_0x4bf0a0)return;_0x5dabfa(_0x247a69);},_0xbafbd4['appendChild'](_0x4f04c1),_0x47d265['push'](_0x4f04c1);if(_0x191873){var _0x5242a=document['createElement']('span');_0x191873['appendChild'](_0x5242a),_0x3d8e63['push'](_0x5242a);}}(_0x5a31ba[_0xdf33c7]));}function _0x24e536(){for(var _0x3fc397=0x183f*-0x1+0x1b17*-0x1+0x3356;_0x3fc397<_0x5dd86b;_0x3fc397++){var _0x41ad32=_0x3fc397-_0x3931a1;if(_0x41ad32>_0x5dd86b/(-0x1181*-0x1+-0x2b*0xcf+0x2e1*0x6))_0x41ad32-=_0x5dd86b;if(_0x41ad32<-_0x5dd86b/(0x172d+-0x21b6+0xa8b))_0x41ad32+=_0x5dd86b;var _0x998130=Math['abs'](_0x41ad32),_0x42165b=_0x41ad32<0xdd8*0x2+0x1*-0xe87+-0xd29?-(0x79d+0xc54+-0x13f0):0x35f*0x9+-0x5d2*0x2+0x2*-0x959,_0x2b3105=_0x47d265[_0x3fc397],_0xb1d7b9,_0xaf4f70,_0x416c35;if(_0x998130===-0x241+-0x2*-0x93+0x11b*0x1)_0xb1d7b9='translateX(0) rotateY(0deg) scale(1)',_0xaf4f70=-0xe21*-0x1+0x1dd6+-0x2bf6*0x1,_0x416c35=0x1b31+0x20ec+-0x3bf5;else{if(_0x998130===0x26df+0x1049+-0x3727)_0xb1d7b9='translateX('+_0x42165b*(-0x991*0x3+0xa8d+-0x4*-0x49d)+('%) rotateY(')+-_0x42165b*(-0x1cb8+0x195d+-0x379*-0x1)+('deg) scale(.84)'),_0xaf4f70=-0x6*-0x2ab+-0x2452+0x1450+0.8,_0x416c35=-0xcdb+-0xb05+0x17fe;else _0x998130===0x200b+-0x3*0x2a5+-0x181a?(_0xb1d7b9='translateX('+_0x42165b*(0x12a2+0x1528+0x139f*-0x2)+('%) rotateY(')+-_0x42165b*(0x1*-0x799+-0xb3*-0x2a+-0x159d)+('deg) scale(.7)'),_0xaf4f70=0x8a1*0x2+0xa4b+-0x1*0x1b8d+0.45,_0x416c35=0xb28+0x2*0x607+0x3*-0x7b6):(_0xb1d7b9='translateX('+_0x42165b*(-0x6b1*-0x1+0x4dc*0x8+-0x11*0x2a3)+('%) scale(.6)'),_0xaf4f70=0x1dc3*-0x1+0x1*0x56b+0x148*0x13,_0x416c35=0x1c52+-0xe75+-0xdd3);}_0x2b3105['style']['transform']=_0xb1d7b9,_0x2b3105['style']['webkitTransform']=_0xb1d7b9,_0x2b3105['style']['opacity']=_0xaf4f70,_0x2b3105['style']['zIndex']=_0x416c35,_0x2b3105['style']['pointerEvents']=_0x998130===0x544+-0x12e+-0x1*0x416?'auto':'none';if(_0x3d8e63[_0x3fc397])_0x3d8e63[_0x3fc397]['className']=_0x3fc397===_0x3931a1?'on':'';}}function _0x395ba3(_0x96bfde){_0x3931a1=(_0x3931a1+_0x96bfde+_0x5dd86b)%_0x5dd86b,_0x24e536();}_0x24e536(),_0xbafbd4['addEventListener']('touchstart',function(_0x576e41){if(!_0x576e41['touches'][0x1*0x1c4b+0x1*0xba0+-0x3a1*0xb])return;_0x168920=_0x576e41['touches'][0x1*-0xa2f+0x1326+0xf*-0x99]['clientX'],_0x192fc2=_0x576e41['touches'][0x2218+0x218f+0x43a7*-0x1]['clientY'],_0x4bf0a0=![];},{'passive':!![]}),_0xbafbd4['addEventListener']('touchmove',function(_0x618ddd){if(!_0x618ddd['touches'][0x15eb+0x3*0x36+0xfb*-0x17])return;if(Math['abs'](_0x618ddd['touches'][-0x1594+-0x2*-0x13c+0x131c]['clientX']-_0x168920)>0x50f+0x5*-0x473+-0xe8*-0x13||Math['abs'](_0x618ddd['touches'][0x16fc+-0xe5f*-0x2+-0x33ba]['clientY']-_0x192fc2)>-0xe5*-0x1f+0x234b+-0x3efe)_0x4bf0a0=!![];},{'passive':!![]}),_0xbafbd4['addEventListener']('touchend',function(_0x5c9a5a){if(_0x168920===null||!_0x5c9a5a['changedTouches'][-0x236*-0x1+0x4*0xf5+-0x305*0x2])return;var _0x224a84=_0x5c9a5a['changedTouches'][-0x1*0x15ce+-0x22a7+0x61*0x95]['clientX']-_0x168920;_0x168920=null;if(_0x224a84<-(0xd3*-0x21+-0x15*-0x135+-0x1*-0x1fd))_0x395ba3(0x1098+-0xc9+-0x2*0x7e7);else{if(_0x224a84>0xcef+-0xb7e+0x2*-0xa7)_0x395ba3(-(0xb*-0x2ac+0x65*-0x15+0x25ae));}setTimeout(function(){_0x4bf0a0=![];},-0x2637+-0x1*-0x2231+0x4a*0xf);},{'passive':!![]});if(_0x5dd86b>-0xecb+0x3*-0xc8e+0x3476)setInterval(function(){try{if(!document['hidden'])_0x395ba3(-0xac3+-0x1e2f+-0x3b9*-0xb);}catch(_0xc2cacd){}},-0xcfe+0xe9b+0xc0f);},_0x3d0f70['join'](''),JSON['stringify'](_0x5f2e0a),'hiker://page/so?rule=影视聚合')}});},'home':function(){var _0x461d8b=Number(MY_PAGE)||0x1360+-0x2214+-0x5*-0x2f1,_0x276cf1=this['channel']();try{if(_0x461d8b===-0xbd2*0x1+0x35e+-0x1*-0x875)setPageTitle('量子资源 ⚛');var _0x448981=[];if(_0x276cf1==='fav'||_0x276cf1==='hist'){if(_0x461d8b===0x1e9c+-0x15be*-0x1+-0x3459)this['pushTop'](_0x448981,_0x276cf1);return this['local'](_0x448981,_0x461d8b,_0x276cf1);}var _0x4bc2fa={'ac':'detail','pg':_0x461d8b},_0x26ca38='',_0x21fd0f='';_0x276cf1!=='new'&&(_0x26ca38=_0x276cf1,this['SUBS'][_0x276cf1]&&(_0x21fd0f=getMyVar('lz_sub_'+_0x276cf1,String(this['SUBS'][_0x276cf1][0x1*-0x21e9+-0xb*0xe3+0x2baa][0x185f*0x1+0x29*0xb2+-0x34e0])),_0x26ca38=_0x21fd0f),_0x4bc2fa['t']=_0x26ca38);var _0x5548f6=_0x276cf1==='new'?'':getMyVar('lz_year_'+_0x276cf1,''),_0x2ad126=getMyVar('lz_h_'+_0x276cf1,'');if(_0x5548f6)_0x4bc2fa['year']=_0x5548f6;if(_0x2ad126)_0x4bc2fa['h']=_0x2ad126;var _0x3a9773=this['api'](_0x4bc2fa);if(_0x461d8b>-0x4*-0x52+0x1*-0x22d2+0x218b&&_0x461d8b>(Number(_0x3a9773['pagecount'])||0x135f+0x115e+-0x5f*0x63)){setResult([]);return;}var _0x426836=this['rows'](_0x3a9773['list']);if(_0x461d8b===-0x1*-0x431+-0xfd2+0xba2){if(_0x276cf1==='new'&&!_0x2ad126)this['pushBanner'](_0x448981,_0x426836);this['pushTop'](_0x448981,_0x276cf1),this['pushFilters'](_0x448981,_0x276cf1,_0x21fd0f,_0x5548f6,_0x2ad126,_0x3a9773['total']);}if(!_0x426836['length']){if(_0x461d8b>0x1*-0x10+-0x14f8+0xf*0x167){setResult([]);return;}setResult(_0x448981['concat'](this['tip'](_0x3a9773['_err']?'接口没连上，点「🌐 换线」或下拉刷新':'这里还没有片子，换个筛选试试',0x23d3+-0x9f*0x35+0x13*-0x27)));return;}this['concatInto'](_0x448981,this['cards'](_0x426836,'movie_3_marquee','lz_'+_0x276cf1+'_'+_0x461d8b));if(_0x461d8b>=(Number(_0x3a9773['pagecount'])||-0x1*0x61f+-0xe8+0x64*0x12))_0x448981['push'](this['footer']());setResult(_0x448981);}catch(_0x5e1a22){setResult(this['tip']('出错了：'+(_0x5e1a22['message']||_0x5e1a22),-0x675+0x1da5*0x1+0x5*-0x4a2));}},'pushFilters':function(_0x43b09b,_0x191aae,_0x3e7852,_0x515e78,_0x1b2780,_0x31ceb6){if(this['SUBS'][_0x191aae]){var _0x2818ee=this['SUBS'][_0x191aae];for(var _0xe48fd0=-0x1551+-0x1*0x1cab+0x4*0xc7f;_0xe48fd0<_0x2818ee['length'];_0xe48fd0++){var _0x3b78d8=String(_0x2818ee[_0xe48fd0][0x1*-0x9a1+0x2f*-0x91+0x2441*0x1])===String(_0x3e7852);_0x43b09b['push'](this['pillSm'](_0x2818ee[_0xe48fd0][0x1d85+0x2a*-0x4a+-0x1161],_0x3b78d8,_0x3b78d8?'hiker://empty':this['setVar']('lz_sub_'+_0x191aae,_0x2818ee[_0xe48fd0][0x3*0x9c8+-0x113c+-0xc1b])));}_0x43b09b['push']({'col_type':'blank_block'});}var _0x171837=[['全部时间',''],['24小时内','24'],['3天内','72'],['一周内','168']];for(var _0x2a5ffe=0x5*-0x754+0x19c1+0xae3;_0x2a5ffe<_0x171837['length'];_0x2a5ffe++){var _0x5a0124=_0x171837[_0x2a5ffe][-0x11a*-0x1a+0x2*0x1204+-0x40ab]===_0x1b2780;_0x43b09b['push'](this['pillSm'](_0x171837[_0x2a5ffe][0x432*-0x9+0x1c9e+-0xd*-0xb4],_0x5a0124,_0x5a0124?'hiker://empty':this['setVar']('lz_h_'+_0x191aae,_0x171837[_0x2a5ffe][0x17d5+-0x7*-0x137+0x3*-0xac7])));}if(_0x191aae!=='new'){_0x43b09b['push']({'col_type':'blank_block'});var _0x179405=new Date()['getFullYear'](),_0x6aedde=[['全部年份','']];for(var _0x2ed03a=_0x179405;_0x2ed03a>_0x179405-(0x4f*-0x13+0x575+0x74);_0x2ed03a--)_0x6aedde['push']([String(_0x2ed03a),String(_0x2ed03a)]);for(var _0x57301e=-0x441*-0x7+0x1*-0xaa3+0xaf*-0x1c;_0x57301e<_0x6aedde['length'];_0x57301e++){var _0x2c6f53=_0x6aedde[_0x57301e][-0x248d+0x1d1c+0x772]===_0x515e78;_0x43b09b['push'](this['pillSm'](_0x6aedde[_0x57301e][0x1fb8+0x10cd+0x1*-0x3085],_0x2c6f53,_0x2c6f53?'hiker://empty':this['setVar']('lz_year_'+_0x191aae,_0x6aedde[_0x57301e][0x1f49*0x1+0x106+-0x204e])));}}_0x43b09b['push']({'title':'‘‘’’<small><font color=#BBBBBB>'+(_0x31ceb6?'共 '+_0x31ceb6+(' 部 · 按更新时间'):'')+('</font></small>'),'col_type':'text_1','url':'hiker://empty','extra':{'lineVisible':![]}});},'addFav':function(_0xe6b7af){var _0x2090f9=this['store']('lz_fav')['filter'](function(_0x4cb792){return _0x4cb792['id']!==_0xe6b7af['id'];});return _0x2090f9['unshift'](_0xe6b7af),setItem('lz_fav',JSON['stringify'](_0x2090f9['slice'](0x86a+0x39*-0xb+-0x5f7,0x1937+0x2168+0x7*-0x835))),'toast://追剧成功 (๑•̀ㅂ•́)و✧';},'delFav':function(_0x4b6e64){return setItem('lz_fav',JSON['stringify'](this['store']('lz_fav')['filter'](function(_0x36b2cc){return _0x36b2cc['id']!==_0x4b6e64;}))),refreshPage(![]),'toast://已取消追剧';},'isFav':function(_0x187d9e){var _0x38b7fb=this['store']('lz_fav');for(var _0x5e8af8=0xb89+-0xa2c+0x1*-0x15d;_0x5e8af8<_0x38b7fb['length'];_0x5e8af8++)if(_0x38b7fb[_0x5e8af8]['id']===_0x187d9e)return!![];return![];},'local':function(_0x3c719b,_0x4d33c3,_0x1ca525){if(_0x4d33c3>0xa05+0xa*-0x49+-0x72a){setResult([]);return;}var _0x62727a=_0x1ca525==='fav'?'lz_fav':'lz_hist',_0x5699c5=this['store'](_0x62727a);if(!_0x5699c5['length']){setResult(_0x3c719b['concat'](this['tip'](_0x1ca525==='fav'?'还没有追剧，详情页点「追剧」或长按海报':'还没看过东西呢',0xa63*0x3+-0x166c+-0x8ba*0x1))['concat']([this['footer']()]));return;}_0x3c719b['push']({'title':'‘‘’’<small><font color=#999999>'+(_0x1ca525==='fav'?'我的追剧 '+_0x5699c5['length']+(' 部　长按取消'):'最近看过　长按删除')+('</font></small>'),'col_type':'text_1','url':'hiker://empty','extra':{'lineVisible':![]}});for(var _0x8d096c=0x1bf9+0x1476+0x306f*-0x1;_0x8d096c<_0x5699c5['length'];_0x8d096c++){var _0x450e1d=_0x5699c5[_0x8d096c];_0x3c719b['push']({'title':_0x450e1d['title'],'desc':_0x1ca525==='fav'?_0x450e1d['note']||'':'看到 '+(_0x450e1d['ep']||''),'img':this['img'](_0x450e1d['pic']),'url':this['detailUrl'](_0x450e1d['id'],_0x450e1d['title']),'col_type':'movie_3_marquee','extra':{'pageTitle':_0x450e1d['title'],'inheritTitle':![],'longClick':[{'title':_0x1ca525==='fav'?'取消追剧':'删除记录','js':$['toString'](function(_0x37aada,_0x5344e0){var _0x221d15=[];try{_0x221d15=JSON['parse'](getItem(_0x37aada,'[]'));}catch(_0x4630ac){}return setItem(_0x37aada,JSON['stringify'](_0x221d15['filter'](function(_0x15fd27){return _0x15fd27['id']!==_0x5344e0;}))),refreshPage(![]),'toast://删掉啦';},_0x62727a,_0x450e1d['id'])}]}});}if(_0x1ca525==='hist')_0x3c719b['push']({'title':'‘‘’’<small><font color=#CCCCCC>清空记录</font></small>','col_type':'text_center_1','url':$('#noLoading#')['lazyRule'](function(){return setItem('lz_hist','[]'),refreshPage(![]),'toast://清空啦';})});_0x3c719b['push'](this['footer']()),setResult(_0x3c719b);},'searchFor':function(kw,page){kw=String(kw||'')['trim']();if(!kw)return{'items':[],'total':0,'pages':1,'hasNext':false};var pg=Number(page)||1;var r=this['api']({'ac':'detail','wd':kw,'pg':pg});if(!r||!r['list'])return{'items':[],'total':0,'pages':1,'hasNext':false,'blocked':'empty'};var items=this['rows'](r['list']);if(pg===1)items['sort'](function(a,b){return(b['title']['indexOf'](kw)===0)-(a['title']['indexOf'](kw)===0)||(b['title']===kw)-(a['title']===kw);});var pc=Number(r['pagecount'])||1;return{'items':items,'total':Number(r['total'])||items['length'],'pages':pc,'hasNext':pg<pc};},'wall':function(d,rows,prefix){var cs=this['cards'](rows,'movie_2',prefix||'lz_s');for(var i=0;i<cs['length'];i++)d['push'](cs[i]);},'isBlocked':function(it){var s=String((it&&it['vod_name']||'')+' '+(it&&it['type_name']||'')+' '+(it&&it['vod_class']||''));for(var i=0;i<this['BLOCK']['length'];i++){if(s['indexOf'](this['BLOCK'][i])>=0)return true;}return false;},'setCh':function(v){return $('#noLoading#')['lazyRule'](function(vv){var M=null;try{M=$['require']('csdown')['Lz'];}catch(e){}try{if(M&&M['SUBS']&&M['SUBS'][vv])putMyVar('lz_sub_'+vv,String(M['SUBS'][vv][0][1]));putMyVar('lz_year_'+vv,'');putMyVar('lz_h_'+vv,'');}catch(e){}return putMyVar('lz_ch',vv),refreshPage(false),'hiker://empty';},v);},'parseLines':function(_0x11c254){var _0x1a8799=String(_0x11c254['vod_play_from']||'')['split']('$$$'),_0x5c2aac=String(_0x11c254['vod_play_url']||'')['split']('$$$'),_0x2db24c=[];for(var _0x5aee35=0xf79+-0x5d5+-0x1*0x9a4;_0x5aee35<_0x1a8799['length'];_0x5aee35++)_0x2db24c['push']({'code':_0x1a8799[_0x5aee35],'raw':_0x5c2aac[_0x5aee35]||''});if(_0x11c254['vod_down_url'])_0x2db24c['push']({'code':_0x11c254['vod_down_from']||'http','raw':_0x11c254['vod_down_url']});var _0x2c6422=[],_0x12bf9d={};for(var _0x3b3ff0=0xffb*-0x2+0x4cd+0x199*0x11;_0x3b3ff0<_0x2db24c['length'];_0x3b3ff0++){var _0x4ce766=_0x2db24c[_0x3b3ff0],_0x1a7055=String(_0x4ce766['code']||'')['trim']();if(!_0x1a7055||_0x12bf9d[_0x1a7055])continue;var _0x59333d=[],_0x289aed=String(_0x4ce766['raw'])['split']('#');for(var _0x9c2e1f=0x287*0x2+0xa8*-0x34+-0xe89*-0x2;_0x9c2e1f<_0x289aed['length'];_0x9c2e1f++){var _0x38f769=_0x289aed[_0x9c2e1f]['trim']();if(!_0x38f769)continue;var _0x17861e=_0x38f769['indexOf']('$'),_0x11bbd1=_0x17861e>=-0x1f54+0x1*0xc2+0x1e92?_0x38f769['slice'](-0x8e1*0x3+-0x12d9+0x2d7c,_0x17861e):'第'+(_0x59333d['length']+(-0xdbc+-0x200+-0x11*-0xed))+'集',_0x5ef707=_0x17861e>=-0x1ce6+-0x1*0x83f+0x101*0x25?_0x38f769['slice'](_0x17861e+(-0x1*0x2559+-0x4dc*-0x7+0x356)):_0x38f769;if(!/^https?:\/\//i['test'](_0x5ef707))continue;_0x59333d['push']({'name':this['clean'](_0x11bbd1)||String(_0x59333d['length']+(-0x941*0x3+0x1093*-0x1+0x2c57)),'url':_0x5ef707['trim']()});}if(!_0x59333d['length'])continue;_0x12bf9d[_0x1a7055]=-0x1a*0x151+-0x18f4*0x1+0x6d*0x8b,_0x2c6422['push']({'code':_0x1a7055,'name':this['LINE_NAME'][_0x1a7055]||_0x1a7055,'eps':_0x59333d});}var _0x20aba8=this['LINE_ORDER'];return _0x2c6422['sort'](function(_0x41ab80,_0x57bdbd){return(_0x41ab80['code']in _0x20aba8?_0x20aba8[_0x41ab80['code']]:-0x3*0x2a6+-0x26a2*-0x1+-0x1ea7)-(_0x57bdbd['code']in _0x20aba8?_0x20aba8[_0x57bdbd['code']]:0xde7*0x2+-0x3e*-0x4+0x1cbd*-0x1);}),_0x2c6422;},'pushHeadCard':function(_0x47cda0,_0x1ec989){var _0x4932db=this['ACC'],_0x69af6c=this['ACC2'],_0x1a64d1=[],_0x52d85d=this['esc'],_0x26cebf;_0x1a64d1['push']('<meta charse'+'t=\x22u'+'tf-8'+'\x22><m'+'eta name'+'=\x22vi'+'ewpo'+'rt\x22 '+'content='+'\x22wid'+'th=device-width,initial-scale=1,user-scalable=no'+'\x22>'),_0x1a64d1['push']('<style>*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system'+',\x22Pi'+'ngFang S'+'C\x22,s'+'ans-serif}'),_0x1a64d1['push']('.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'),_0x1a64d1['push']('.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'),_0x1a64d1['push']('.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'),_0x1a64d1['push']('.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'),_0x1a64d1['push']('.row{position:relative;display:flex;height:100%;padding:12px}'),_0x1a64d1['push']('.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'),_0x1a64d1['push']('.pic img{width:100%;height:100%;object-fit:cover;display:block}'),_0x1a64d1['push']('.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'),_0x1a64d1['push']('h1{color:#fff;font-size:17px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'),_0x1a64d1['push']('.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'),_0x1a64d1['push']('.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:10.5px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+_0x4932db+(',#A29BFE)}')),_0x1a64d1['push']('.tags span.o{background:linear-gradient(90deg,'+_0x69af6c+(',#7FE3F5)}')),_0x1a64d1['push']('p{margin-top:3px;color:rgba(255,255,255,.72);font-size:11.5px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}'),_0x1a64d1['push']('</style>');var _0x8a00e5='',_0x7a537a='';for(_0x26cebf=0xaa1+-0xf*0x185+-0xc2a*-0x1;_0x26cebf<_0x1ec989['b']['length'];_0x26cebf++)_0x8a00e5+='<span'+(_0x26cebf===-0x37*0xa6+0x22e4+0xc6?' cla'+'ss=\x22'+'o\x22':'')+'>'+_0x52d85d(_0x1ec989['b'][_0x26cebf])+('</span>');for(_0x26cebf=0x997*0x1+-0x13f5+-0x1*-0xa5e;_0x26cebf<_0x1ec989['l']['length'];_0x26cebf++)_0x7a537a+='<p><b>'+_0x52d85d(_0x1ec989['l'][_0x26cebf][-0xb6f*-0x3+0xac7+-0x5*0x904])+'</b>'+_0x52d85d(_0x1ec989['l'][_0x26cebf][-0x1*-0x515+-0x1872+-0x2*-0x9af])+'</p>';_0x1a64d1['push']('<div cla'+'ss=\x22'+'wrap'+'\x22><d'+'iv class'+'=\x22bg'+'\x22 st'+'yle='+'\x22bac'+'kground-image:ur'+'l(\x27'+_0x52d85d(_0x1ec989['p'])+('\x27)\x22>'+'</div><div class'+'=\x22ma'+'sk\x22>'+'</div><div class'+'=\x22gl'+'ow\x22>'+'</div>')),_0x1a64d1['push']('<div cla'+'ss=\x22'+'row\x22'+'><div class='+'\x22pic'+'\x22><i'+'mg s'+'rc=\x22'+_0x52d85d(_0x1ec989['p'])+('\x22 re'+'ferrerpolicy'+'=\x22no'+'-referre'+'r\x22 o'+'nerr'+'or=\x22'+'this.style.opacity=0'+'\x22></'+'div>')),_0x1a64d1['push']('<div cla'+'ss=\x22'+'info'+'\x22><h'+'1>'+_0x52d85d(_0x1ec989['t'])+('</h1><div class='+'\x22tag'+'s\x22>')+_0x8a00e5+('</div>')+_0x7a537a+('</div></div></div>')),_0x47cda0['push']({'url':'about:blank#autoCache#','desc':'168&&list','col_type':'x5_webview_single','extra':{'jsLoadingInject':!![],'js':$['toString'](function(_0x3f623f){if(window['__lzHead'])return;window['__lzHead']=-0x1972+-0x14ac+0x2e1f*0x1,document['documentElement']['innerHTML']=_0x3f623f;},_0x1a64d1['join'](''))}});},'detail':function(){try{var _0x2f93ea=this['qs']('id'),_0x5a311b=this['api']({'ac':'detail','ids':_0x2f93ea}),_0x534905=(_0x5a311b['list']||[])[0x19f1+-0x3*-0x16f+-0x1e3e];if(!_0x534905){setResult(this['tip'](_0x5a311b['_err']?'接口没连上，下拉刷新试试':'这部片子找不到了',-0x76f*0x3+-0x1888+-0x2eda*-0x1));return;}var _0x2bba88=this['clean'](_0x534905['vod_name'])||this['qs']('title')||'详情';try{setPageTitle(_0x2bba88['length']>0x2569+0x17f0+-0x3d4b?_0x2bba88['slice'](0xb44+0x222f+-0x2d73,0x7f0+0x9cd+-0x5e5*0x3)+'…':_0x2bba88);}catch(_0x56e91b){}var _0x32d91a=_0x534905['vod_pic']||'',_0x33a0d2=[_0x534905['type_name'],_0x534905['vod_year']&&_0x534905['vod_year']!=='0'?_0x534905['vod_year']:'',this['clean'](_0x534905['vod_area']),this['clean'](_0x534905['vod_lang'])]['concat'](String(_0x534905['vod_class']||'')['split'](/[,，\/]/))['map'](function(_0x519893){return String(_0x519893||'')['trim']();})['filter'](function(_0x3515ce,_0x19140a,_0x403010){return _0x3515ce&&_0x403010['indexOf'](_0x3515ce)===_0x19140a;})['slice'](-0x1d20*-0x1+-0x1f56+-0x1*-0x236,0x26d0+0x353*-0x2+-0x2025),_0x2aab39=Number(_0x534905['vod_douban_score'])>0x4*0x57d+-0x2085+0x5*0x21d?_0x534905['vod_douban_score']:Number(_0x534905['vod_score'])>0x209d+0x1*0xbcf+-0x2c6c?_0x534905['vod_score']:'',_0x491b6d=this['clean'](_0x534905['vod_remarks'])||'',_0x3d2ff0=this['clean'](_0x534905['vod_director'])['replace'](/,+$/,'')['split'](',')['slice'](-0x1ca2+0xb82+0x1120,0x1e*0x12f+-0x284+0x1*-0x20fb)['join'](' / '),_0x260dda=[];_0x260dda['push'](this['pill']('‹ 返回',![],$('#noLoading#')['lazyRule'](function(){return back(![]),'hiker://empty';}),'tog')),_0x260dda['push']({'col_type':'blank_block'}),this['pushHeadCard'](_0x260dda,{'t':_0x2bba88,'p':_0x32d91a,'b':_0x33a0d2,'l':[['状态',_0x491b6d+(_0x2aab39?'　评分 '+_0x2aab39:'')],['导演',_0x3d2ff0],['更新',String(_0x534905['vod_time']||'')['slice'](0x1aa9*-0x1+0x16b6+0x3f3,-0x1*-0x98f+-0x449+-0x3a*0x17)]]['filter'](function(_0x3a21a2){return _0x3a21a2[0xb*-0x1dd+-0x2660+0x3ae0];})['slice'](0x1130+0xabd+-0x1bed,-0x18f2+-0x589+0x1e7e)});var _0x2fe458=this['isFav'](_0x2f93ea),_0x2c6952={'id':_0x2f93ea,'title':_0x2bba88,'pic':_0x32d91a,'note':_0x491b6d};_0x260dda['push']({'title':_0x2fe458?'““””<small><font color='+this['ACC']+('>❤ 已追剧</font></small>'):'““””<small>♡ 追剧</small>','col_type':'text_2','url':$('#noLoading#')['lazyRule'](function(_0x22bbb0,_0x254f8e){var _0x17837f=$['require']('csdown')['Lz'];if(_0x254f8e)return _0x17837f['delFav'](_0x22bbb0['id']);var _0xc4ed0b=_0x17837f['addFav'](_0x22bbb0);return refreshPage(![]),_0xc4ed0b;},_0x2c6952,_0x2fe458)});var _0x28b124=null,_0x5f36e6=this['store']('lz_hist');for(var _0x4b5fda=-0x26ab+0x1058*-0x2+0x475b;_0x4b5fda<_0x5f36e6['length'];_0x4b5fda++)if(_0x5f36e6[_0x4b5fda]['id']===_0x2f93ea){_0x28b124=_0x5f36e6[_0x4b5fda];break;}_0x260dda['push']({'title':'““””<small>'+(_0x28b124?'▶ 续看 '+this['esc'](_0x28b124['ep']||''):'▶ 立即播放')+('</small>'),'col_type':'text_2','url':'hiker://empty','extra':{'id':'lz_resume'}});var _0x3e7850=this['clean'](_0x534905['vod_actor'])['replace'](/,+$/,'');if(_0x3e7850)_0x260dda['push']({'title':'‘‘’’<small><font color=#888888>主演：'+this['esc'](_0x3e7850['split'](',')['slice'](-0xa*-0x4f+0x24a3+-0x27b9,0x1*0xb0f+0x35d*-0xb+0xc*0x22a)['join'](' / '))+('</font></small>'),'col_type':'text_1','url':'hiker://empty','extra':{'lineVisible':![]}});var _0x2969a6=this['clean'](_0x534905['vod_content']||_0x534905['vod_blurb']);if(_0x2969a6)this['pushIntro'](_0x260dda,_0x2969a6,_0x2f93ea);var _0x2f1e07=this['parseLines'](_0x534905);if(!_0x2f1e07['length'])_0x260dda['push']({'title':'暂时还没有播放线路 (；′⌒`)','col_type':'text_center_1','url':'hiker://empty'});else this['pushLines'](_0x260dda,_0x2f93ea,_0x2f1e07,_0x2c6952,_0x28b124);try{if(_0x534905['type_id']){var _0x21befd=this['api']({'ac':'detail','t':_0x534905['type_id']}),_0x379d73=this['rows'](_0x21befd['list'])['filter'](function(_0x3fd61e){return _0x3fd61e['id']!==String(_0x2f93ea);})['slice'](0x15e9+0x1a*-0x17f+0x10fd,-0x1*-0xb9e+-0x2e5*-0x7+-0x4*0x7f6);_0x379d73['length']&&(_0x260dda['push']({'col_type':'line_blank'}),_0x260dda['push'](this['head']('同类新片',this['ACC2'],_0x534905['type_name'])),this['concatInto'](_0x260dda,this['cards'](_0x379d73,'movie_3_marquee','lz_rec')));}}catch(_0x5871c9){}_0x260dda['push']({'title':'‘‘’’<small><font color=#CCCCCC>剧中广告均为资源站自带，请勿相信<br>放不了、卡顿就换条线路 ( •̀ ω •́ )y</font></small>','col_type':'text_center_1','url':'hiker://empty','extra':{'lineVisible':![]}}),_0x260dda['push'](this['footer']()),setResult(_0x260dda);}catch(_0x40a12a){setResult(this['tip']('详情出错：'+(_0x40a12a['message']||_0x40a12a),0x1ff6+0x1b*-0x135+0xa7));}},'pushIntro':function(_0x3d956c,_0x17ba4c,_0x3a4cca){var _0x17c716=getMyVar('lz_intro_'+_0x3a4cca,'0')==='1',_0x3f053a=_0x17ba4c['length']>-0x3d*-0x1+0x2d7*-0xa+0x1c65,_0x40f615=_0x3f053a&&!_0x17c716?_0x17ba4c['slice'](-0x1188+-0x79d*-0x1+0x1*0x9eb,0x2*-0x23f+-0x1716+0x28*0xb2)+'…':_0x17ba4c;_0x3d956c['push']({'title':'<small><font col'+'or=\x22'+'#999'+'999\x22'+'>简介：</font><font col'+'or=\x22'+'#666'+'666\x22'+'>'+this['esc'](_0x40f615)+('</font></small>'),'col_type':'rich_text','url':'hiker://empty'});if(_0x3f053a)_0x3d956c['push']({'title':'““””<small><font col'+'or=\x22'+this['ACC2']+'\x22>'+(_0x17c716?'收起 ▴':'展开全部 ▾')+('</font></small>'),'col_type':'text_center_1','extra':{'lineVisible':![]},'url':$('#noLoading#')['lazyRule'](function(_0xe697f7){return putMyVar('lz_intro_'+_0xe697f7,getMyVar('lz_intro_'+_0xe697f7,'0')==='1'?'0':'1'),refreshPage(![]),'hiker://empty';},_0x3a4cca)});},'playUrl':function(_0x44542a,_0x8b8e22){var _0x4b0b28=_0x44542a['url']||(_0x8b8e22||[])[-0x179b*-0x1+-0x622+-0x1179]||'',_0x5e3b45=/\.(m3u8|mp4|flv|mkv)(\?|$)/i['test'](_0x4b0b28)?_0x4b0b28+('#isVideo=true#'):'video://'+_0x4b0b28,_0x4969ac={'id':_0x44542a['id'],'title':_0x44542a['title'],'pic':_0x44542a['pic'],'ep':_0x44542a['ep'],'code':_0x44542a['code']};return $('#noLoading#')['lazyRule'](function(_0x3fa542,_0x119e43){var _0x501688=[];try{_0x501688=JSON['parse'](getItem('lz_hist','[]'));}catch(_0x685b47){_0x501688=[];}if(!(_0x501688 instanceof Array))_0x501688=[];var _0x5bd2e0=[_0x3fa542];for(var _0x5809e5=-0x12e3*-0x1+0x5ae+-0x13*0x14b;_0x5809e5<_0x501688['length']&&_0x5bd2e0['length']<0x1712+0x1556+-0x2c04;_0x5809e5++)if(_0x501688[_0x5809e5]&&_0x501688[_0x5809e5]['id']!==_0x3fa542['id'])_0x5bd2e0['push'](_0x501688[_0x5809e5]);return setItem('lz_hist',JSON['stringify'](_0x5bd2e0)),_0x119e43;},_0x4969ac,_0x5e3b45);},'altsFor':function(_0x1275db,_0x521159,_0x2f10b5,_0x5187d5){var _0x4eff97=[];for(var _0x92aa63=-0x2318+0xc4b+0x16cd;_0x92aa63<_0x1275db['length'];_0x92aa63++){if(_0x92aa63===_0x521159)continue;var _0x5aaa21=_0x1275db[_0x92aa63]['eps'],_0x238600=null;for(var _0x3a464d=0x1f49*-0x1+-0x2*-0x9df+0xb8b;_0x3a464d<_0x5aaa21['length'];_0x3a464d++)if(_0x5aaa21[_0x3a464d]['name']===_0x5187d5){_0x238600=_0x5aaa21[_0x3a464d];break;}if(!_0x238600&&_0x5aaa21['length']===_0x1275db[_0x521159]['eps']['length'])_0x238600=_0x5aaa21[_0x2f10b5];if(_0x238600)_0x4eff97['push'](_0x238600['url']);}return _0x4eff97;},'pushLines':function(_0x7e449e,_0x5380dc,_0x4cddfe,_0x1a3b5a,_0x2b3671){var _0x1a5253='0';if(_0x2b3671&&_0x2b3671['code']){for(var _0x544400=-0x482+0x25ab*0x1+-0x2129;_0x544400<_0x4cddfe['length'];_0x544400++)if(_0x4cddfe[_0x544400]['code']===_0x2b3671['code'])_0x1a5253=String(_0x544400);}var _0x12d56c=Number(getMyVar('lz_line_'+_0x5380dc,_0x1a5253))||-0xd63+0x37*0x65+-0x2*0x428;if(_0x12d56c>=_0x4cddfe['length'])_0x12d56c=0x4*0x661+0x128e+-0x1609*0x2;var _0x25c3c9=getItem('lz_rev','0')==='1',_0x545f59=_0x4cddfe[_0x12d56c],_0x5d573c=_0x545f59['eps']['length'];if(_0x4cddfe['length']>0x143*-0x19+0x4b0+-0x4*-0x6b7){_0x7e449e['push'](this['pill']('线路',![],'','label'));for(var _0x203ed5=0x446+-0x956+-0x12*-0x48;_0x203ed5<_0x4cddfe['length'];_0x203ed5++){_0x7e449e['push'](this['pill'](_0x4cddfe[_0x203ed5]['name']+'（'+_0x4cddfe[_0x203ed5]['eps']['length']+'）',_0x203ed5===_0x12d56c,_0x203ed5===_0x12d56c?'hiker://empty':this['setVar']('lz_line_'+_0x5380dc,_0x203ed5)));}_0x7e449e['push']({'col_type':'line_blank'});}var _0x1fa208=[];for(var _0x530d84=0x1*0x14c7+0x8*-0xc5+-0x1*0xe9f;_0x530d84<_0x5d573c;_0x530d84++)_0x1fa208['push'](_0x530d84);var _0x2a3901=0x10*-0x86+0x5*0x9+0x1*0x833;if(_0x2b3671){for(var _0x5664e3=0x14fb+-0x23c9*0x1+0x2f6*0x5;_0x5664e3<_0x5d573c;_0x5664e3++)if(_0x545f59['eps'][_0x5664e3]['name']===_0x2b3671['ep']){_0x2a3901=_0x5664e3;break;}}var _0xf1b88c=this,_0xfe5dba=function(_0x314329){var _0x2e8a24=_0x545f59['eps'][_0x314329];return _0xf1b88c['playUrl']({'id':_0x5380dc,'title':_0x1a3b5a['title'],'pic':_0x1a3b5a['pic'],'ep':_0x2e8a24['name'],'url':_0x2e8a24['url'],'code':_0x545f59['code']},_0xf1b88c['altsFor'](_0x4cddfe,_0x12d56c,_0x314329,_0x2e8a24['name']));};for(var _0x32ac9f=0x5*-0x1f7+-0x1*0xbb9+0x158c;_0x32ac9f<_0x7e449e['length'];_0x32ac9f++)if(_0x7e449e[_0x32ac9f]['extra']&&_0x7e449e[_0x32ac9f]['extra']['id']==='lz_resume')_0x7e449e[_0x32ac9f]['url']=_0xfe5dba(_0x2a3901);if(_0x5d573c===0x37c*-0x6+0x1*-0xda3+-0xc9*-0x2c){_0x7e449e['push']({'title':'““””<small>▶ '+this['esc'](_0x545f59['eps'][-0x26*-0x18+-0xcc7+-0x1*-0x937]['name']||'播放')+('</small>'),'col_type':'text_center_1','url':_0xfe5dba(-0x270a+0x15b9+0x1151),'extra':{'cls':'playlist'}});return;}_0x7e449e['push'](this['pill']('选集 · '+_0x5d573c,![],'','label')),_0x7e449e['push'](this['pill'](_0x25c3c9?'⇅ 倒序':'⇅ 正序',![],$('#noLoading#')['lazyRule'](function(){return setItem('lz_rev',getItem('lz_rev','0')==='1'?'0':'1'),refreshPage(![]),'hiker://empty';}),'tog'));if(_0x25c3c9)_0x1fa208['reverse']();var _0x4f895d=0x2f*-0x41+0xdff+-0x1de;if(_0x5d573c>0x1050+0x2530+-0x3544){var _0x330490=Number(getMyVar('lz_seg_'+_0x5380dc,'-1')),_0x3f6f53=Math['ceil'](_0x5d573c/_0x4f895d);if(_0x330490<0x316+0x257*0x1+-0x56d){_0x330490=0x2*-0x6f7+-0xf7*-0x23+0x69d*-0x3;if(_0x2b3671){var _0x5dda40=_0x1fa208['indexOf'](_0x2a3901);if(_0x5dda40>=0x778*0x1+-0x1*0x1373+-0xbfb*-0x1)_0x330490=Math['floor'](_0x5dda40/_0x4f895d);}}if(_0x330490>=_0x3f6f53)_0x330490=0x24c5+0x1*0x1408+-0x38cd;for(var _0x468c4d=-0x1*-0x19ee+0x1317+-0x2d05;_0x468c4d<_0x3f6f53;_0x468c4d++){var _0x56a7d3=_0x545f59['eps'][_0x1fa208[_0x468c4d*_0x4f895d]]['name'],_0x23b1e0=_0x545f59['eps'][_0x1fa208[Math['min'](_0x5d573c,(_0x468c4d+(-0x27b*0x8+0x1012*-0x1+0xbf9*0x3))*_0x4f895d)-(0x7*0x3fd+0x7a6+-0x239*0x10)]]['name'],_0x4ad7cd=(_0x56a7d3['replace'](/[^\d]/g,'')['slice'](-(0x1d4c+0x4*-0x702+0xa*-0x20))||_0x468c4d*_0x4f895d+(-0x156*-0x16+-0x1951+0x412*-0x1))+'-'+(_0x23b1e0['replace'](/[^\d]/g,'')['slice'](-(-0x8fa*-0x1+-0xbd4+0x2de))||Math['min'](_0x5d573c,(_0x468c4d+(-0x26*0x5f+-0xd24+0x1b3f))*_0x4f895d));_0x7e449e['push'](this['pill'](_0x4ad7cd,_0x468c4d===_0x330490,_0x468c4d===_0x330490?'hiker://empty':this['setVar']('lz_seg_'+_0x5380dc,_0x468c4d)));}_0x1fa208=_0x1fa208['slice'](_0x330490*_0x4f895d,(_0x330490+(0x17b3+-0x1106+0x7a*-0xe))*_0x4f895d);}_0x7e449e['push']({'col_type':'line_blank'});var _0x59816e=-0x62a+-0x1*-0xaa5+-0x47b*0x1;for(var _0x47c014=0x953*0x3+0x2587+-0x4180;_0x47c014<_0x1fa208['length'];_0x47c014++)_0x59816e=Math['max'](_0x59816e,_0x545f59['eps'][_0x1fa208[_0x47c014]]['name']['length']);var _0x241cef=_0x5d573c>0x2280+-0x1*0xfd3+0xb*-0x1af?'text_5':_0x5d573c>-0x1c3b+0x1782+0x4cd?'text_4':_0x5d573c<=-0xc25+0x10c*0x5+-0x251*-0x3?'text_2':'text_3';if(_0x59816e>-0x66d+0x26*-0x8+0x7a7)_0x241cef='text_2';else{if(_0x59816e>0x1*-0xe1d+-0x1a15+0x42*0x9c&&(_0x241cef==='text_4'||_0x241cef==='text_5'))_0x241cef='text_3';else{if(_0x59816e>0x503+-0x2*0xcfe+-0xc7*-0x1b&&_0x241cef==='text_5')_0x241cef='text_4';}}var _0x51312e=_0x2b3671?_0x2b3671['ep']:null;for(var _0x1e1552=-0x263b*0x1+-0x1a05+0x4040;_0x1e1552<_0x1fa208['length'];_0x1e1552++){var _0x45a5b0=_0x545f59['eps'][_0x1fa208[_0x1e1552]],_0x3e6a91=_0x45a5b0['name']===_0x51312e;_0x7e449e['push']({'title':_0x3e6a91?'““””<font color='+'\x22'+this['ACC']+('\x22><s'+'mall><small><small>')+this['esc'](_0x45a5b0['name'])+('</small></small></small></font>'):'““””<font si'+'ze=\x22'+'1\x22><'+'small><small><small>'+this['esc'](_0x45a5b0['name'])+('</small></small></small></font>'),'col_type':_0x241cef,'url':_0xfe5dba(_0x1fa208[_0x1e1552]),'extra':{'id':'lz_ep_'+_0x1fa208[_0x1e1552],'inheritTitle':![],'cls':'playlist'}});}},'footer':function(){return{'title':'— 到底啦 —','col_type':'text_center_1','url':'hiker://empty'};},'saveHist':function(_0xefac1c){var _0x1c6440=this['store']('lz_hist')['filter'](function(_0x234aea){return _0x234aea['id']!==_0xefac1c['id'];});_0x1c6440['unshift']({'id':_0xefac1c['id'],'title':_0xefac1c['title'],'pic':_0xefac1c['pic'],'ep':_0xefac1c['ep'],'code':_0xefac1c['code']}),setItem('lz_hist',JSON['stringify'](_0x1c6440['slice'](-0x870+-0x3*-0x755+0x59*-0x27,0x2355+0x9bb*0x2+-0x3667)));},'direct':function(_0x1c7754){return/\.(m3u8|mp4|flv|mkv)(\?|$)/i['test'](String(_0x1c7754||''));},'play':function(_0x2d45fd,_0xddeb01){this['saveHist'](_0x2d45fd);var _0x54a53d=_0x2d45fd['url']||(_0xddeb01||[])[-0x2702*-0x1+0x1fbd+-0x1*0x46bf]||'';if(this['direct'](_0x54a53d))return _0x54a53d+('#isVideo=true#');return'video://'+_0x54a53d;}
},
    Ngua: (function(){

var HOST='https://nangua1.tv';
var ACC='#6C5CE7',ACC2='#00B8D9',SOFT='#F2F0FF';
var CATS=[{n:'最新',id:'all'},{n:'电影',id:'movie'},{n:'剧集',id:'drama'},{n:'综艺',id:'variety'},{n:'动漫',id:'anime'},{n:'短剧',id:'short'},{n:'纪录',id:'doc'},{n:'体育',id:'sports'},{n:'追剧',id:'fav'},{n:'看过',id:'hist'}];
var CATIDS=['all','movie','drama','variety','anime','short','doc','sports','fav','hist'];
var ROT=['movie','drama','variety','anime','short','doc'];
var SEG=60;
var SUBS={
  drama:[{l:'国产',k:'r',v:['大陆','中国大陆']},{l:'港剧',k:'r',v:['香港']},{l:'台剧',k:'r',v:['台湾']},{l:'韩剧',k:'r',v:['韩国']},{l:'日剧',k:'r',v:['日本']},{l:'欧美',k:'r',v:['美国','英国','加拿大','法国','德国','澳大利亚']},{l:'泰剧',k:'r',v:['泰国']},{l:'海外',k:'rx',v:[]}],
  movie:[{l:'动作',k:'c',v:'动作片'},{l:'科幻',k:'c',v:'科幻片'},{l:'剧情',k:'c',v:'剧情片'},{l:'恐怖',k:'c',v:'恐怖片'},{l:'喜剧',k:'c',v:'喜剧片'},{l:'爱情',k:'c',v:'爱情片'}],
  variety:[{l:'大陆',k:'c',v:'大陆综艺'},{l:'港台',k:'c',v:'港台综艺'},{l:'日韩',k:'c',v:'日韩综艺'},{l:'欧美',k:'c',v:'欧美综艺'}],
  anime:[{l:'国产',k:'c',v:'国产动漫'},{l:'日韩',k:'c',v:'日韩动漫'},{l:'动画',k:'c',v:'动画片'}],
  short:[{l:'都市脑洞',k:'c',v:'都市脑洞'},{l:'古装仙侠',k:'c',v:'古装仙侠'},{l:'反转爽文',k:'c',v:'反转爽文'}]
};
var TIMES=[{l:'全部时间',v:''},{l:'24小时内',v:'24'},{l:'3天内',v:'72'},{l:'一周内',v:'168'}];
function kStrip(s){return String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');}
function kEsc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function kEnc(s){try{return encodeURIComponent(s);}catch(e){return String(s);}}
function kFetch(url){try{var h=fetch(url);return h||'';}catch(e){return '';}}
function kGet(url){var txt=kFetch(url);var j=null;try{j=JSON.parse(txt);}catch(e){}return (j&&j.data)||null;}

function kQs(n){var u=String(typeof MY_URL!=='undefined'?MY_URL:'');var m=u.match(new RegExp('[?&#]'+n+'=([^&@#]*)'));if(m){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}return '';}
function kDetailUrl(id){return 'hiker://empty?page=fypage&id='+kEnc(id)+'#noHistory#@rule=js:$.require("csdown").detail("ngua")';}
function kPack(ep,vid,title,pic){return ep.url+'|||'+vid+'|||'+(ep.name||'')+'|||'+(title||'')+'|||'+(pic||'');}
function kJArr(key){try{var a=JSON.parse(getMyVar(key,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
function kJSet(key,arr){try{putMyVar(key,JSON.stringify(arr));}catch(e){}}
function kMovie3(v){
  return {title:kEsc(v.title||''),desc:v.latest||'',img:v.cover||'https://gcore.jsdelivr.net/gh/ls125781003/lmtubiao@main/more/200.png',url:kDetailUrl(v.id),col_type:'movie_3',extra:{id:'ngua_'+v.id,longClick:[{title:'❤ 加入追剧',js:$.toString(function(it){return $.require('csdown').Ngua.addFav(it);},{id:v.id,title:v.title||'',pic:v.cover||'',latest:v.latest||''})}]}};
}
function kRow(rows,ch){for(var i=0;i<rows.length;i++){if(rows[i].channel===ch){return rows[i];}}return null;}
function kPill(t,active,url){
  var it={title:t,col_type:'scroll_button',url:url||'hiker://empty'};
  if(active){it.title='‘‘’’<b><font color="#FFFFFF">'+t+'</font></b>';it.extra={backgroundColor:ACC};}
  return it;
}
function kPillSm(t,active,url,accColor){
  var it={title:t,col_type:'scroll_button',url:url||'hiker://empty'};
  if(active){it.title='‘‘’’<b><font color="#FFFFFF">'+t+'</font></b>';it.extra={backgroundColor:accColor||ACC};}
  else{it.extra={backgroundColor:SOFT};}
  return it;
}
function kMoreBtn(){
  return {title:'>',col_type:'scroll_button',url:'hiker://empty',extra:{backgroundColor:'#EDEDED'}};
}
function kPills(d,cat){
  d.push(kPill('⇤ 选站',false,'hiker://empty?page=fypage#noHistory#@rule=js:$.require("csdown").home()'));
  d.push(kPill('🔍 搜索',false,'hiker://page/so?rule=影视聚合'));
  for(var i=0;i<CATS.length;i++){
    var active=(cat===CATS[i].id);
    d.push(kPill(CATS[i].n,active,active?'hiker://empty':$('#noLoading#').lazyRule(function(idx){var ids=['all','movie','drama','variety','anime','short','doc','sports','fav','hist'];try{putMyVar('ngua_sub','');putMyVar('ngua_time','');putMyVar('ngua_year','');}catch(e){}putMyVar('ngua_cat',ids[idx]);refreshPage(false);return 'hiker://empty';},i)));
  }
  d.push(kMoreBtn());
  d.push({col_type:'blank_block'});
}
function kSubOpts(ch,items){
  var base=SUBS[ch]||[];
  var opts=base.slice(0);
  if(!base.length||base[0].k!=='r'){
    var seen={};
    for(var i=0;i<opts.length;i++){seen[opts[i].l]=1;}
    for(var j=0;j<(items||[]).length;j++){
      var c=items[j].category||'';
      if(!c){continue;}
      var label=c.replace(/(剧|片|综艺|动漫|纪录片|记录片)$/,'');
      if(!label){label=c;}
      if(!seen[label]){seen[label]=1;opts.push({l:label,k:'c',v:c});}
    }
  }
  return opts.slice(0,8);
}
function kEffSub(ch,items){
  var cur=''; try{cur=getMyVar('ngua_sub','')||'';}catch(e){}
  return cur;
}
function kSubMatch(it,opt){
  if(opt.k==='r'){var regs=opt.v;for(var i=0;i<regs.length;i++){if(String(it.region||'')===regs[i]){return true;}}return false;}
  if(opt.k==='rx'){var dom=['大陆','中国大陆','香港','台湾','韩国','日本','美国','英国','加拿大','法国','德国','澳大利亚','泰国'];return dom.indexOf(String(it.region||''))<0;}
  if(opt.k==='c'){return String(it.category||'')===opt.v;}
  return true;
}
function kApplyFilters(items,ch){
  var sub=kEffSub(ch,items);
  var y=''; try{y=getMyVar('ngua_year','')||'';}catch(e){}
  var opt=null;
  if(sub){
    var opts=kSubOpts(ch,items);
    for(var i=0;i<opts.length;i++){if(opts[i].l===sub){opt=opts[i];break;}}
    if(!opt){
      // label not in this page's options: resolve it against the page's
      // categories (dynamic channels), so pagination keeps filtering
      for(var m=0;m<items.length;m++){
        var c=items[m].category||'';
        var lab=c.replace(/(剧|片|综艺|动漫|纪录片|记录片)$/,'')||c;
        if(lab===sub){opt={l:sub,k:'c',v:c};break;}
      }
    }
    if(!opt){return [];}
  }
  var out=[];
  for(var j=0;j<items.length;j++){
    var it=items[j];
    if(opt&&!kSubMatch(it,opt)){continue;}
    if(y&&String(it.year||'')!==y){continue;}
    out.push(it);
  }
  return out;
}
function kHasFilter(ch,items){
  var y=''; try{y=getMyVar('ngua_year','')||'';}catch(e){}
  return !!kEffSub(ch,items)||!!y;
}
function kSubRow(d,ch,items){
  var opts=kSubOpts(ch,items);
  if(!opts.length){return;}
  var cur=kEffSub(ch,items);
  d.push(kPillSm('全部',!cur,$('#noLoading#').lazyRule(function(v){try{putMyVar('ngua_sub',v);}catch(e){}refreshPage(false);return 'hiker://empty';},''),ACC2));
  for(var i=0;i<opts.length;i++){
    d.push(kPillSm(opts[i].l,opts[i].l===cur,opts[i].l===cur?'hiker://empty':$('#noLoading#').lazyRule(function(v){try{putMyVar('ngua_sub',v);}catch(e){}refreshPage(false);return 'hiker://empty';},opts[i].l),ACC2));
  }
  d.push(kMoreBtn());
  d.push({col_type:'blank_block'});
}
function kTimeRow(d){
  var cur=''; try{cur=getMyVar('ngua_time','')||'';}catch(e){}
  for(var i=0;i<TIMES.length;i++){
    d.push(kPillSm(TIMES[i].l,TIMES[i].v===cur,TIMES[i].v===cur?'hiker://empty':$('#noLoading#').lazyRule(function(v){try{putMyVar('ngua_time',v);}catch(e){}refreshPage(false);return 'hiker://empty';},TIMES[i].v),ACC2));
  }
  d.push(kMoreBtn());
  d.push({col_type:'blank_block'});
}
function kYearRow(d,items){
  var yset={};
  for(var k=0;k<items.length;k++){var yy=items[k].year; if(yy){yset[String(yy)]=1;}}
  var years=Object.keys(yset).sort(function(a,b){return parseInt(b,10)-parseInt(a,10);}).slice(0,8);
  if(!years.length){return;}
  var cur=''; try{cur=getMyVar('ngua_year','')||'';}catch(e){}
  d.push(kPillSm('全部年份',!cur,$('#noLoading#').lazyRule(function(v){try{putMyVar('ngua_year',v);}catch(e){}refreshPage(false);return 'hiker://empty';},''),ACC2));
  for(var m=0;m<years.length;m++){
    d.push(kPillSm(years[m],years[m]===cur,years[m]===cur?'hiker://empty':$('#noLoading#').lazyRule(function(v){try{putMyVar('ngua_year',v);}catch(e){}refreshPage(false);return 'hiker://empty';},years[m]),ACC2));
  }
  d.push(kMoreBtn());
  d.push({col_type:'blank_block'});
}
function kFavHas(id){
  var arr=kJArr('ngua_fav');
  for(var i=0;i<arr.length;i++){if(String(arr[i].id)===String(id)){return true;}}
  return false;
}
function kHistGet(id){
  var arr=kJArr('ngua_hist');
  for(var i=0;i<arr.length;i++){if(String(arr[i].id)===String(id)){return arr[i];}}
  return null;
}
function kRecentGet(){return kJArr('ngua_recent');}
function kRecentAdd(kw){
  var arr=kJArr('ngua_recent');
  arr=arr.filter(function(x){return x!==kw;});
  arr.unshift(kw);
  if(arr.length>8){arr.length=8;}
  kJSet('ngua_recent',arr);
}
function setDesc(d, desc, num, id) {
    if (!desc || !String(desc).replace(/\s+/g, '')) { return; }
    num = num || 100;
    desc = String(desc).replace(/\s+/g, ' ').replace(/&nbsp;/g, ' ').replace(/^\s+|\s+$/g, '');
    if (!desc) { return; }
    var head = '<b><font color="#00B8D9">∷剧情简介\t</font></b>';
    var m = 'ngua_intro_' + id;
    var full = '　　' + desc;
    var isLong = desc.length > num;
    var sdc = isLong ? ('　　' + desc.substr(0, num)) : full;
    var title = head;
    if (isLong) {
        var fn = '(function(dc,sdc,m,cs){'
            + 'var show=getMyVar(m,"0");'
            + 'var title=findItem(m).title;'
            + 'var re=/(<\\/small><br>.*?>).+/g;'
            + 'var exp="展开:";var ret="收起:";'
            + 'if(show=="1"){'
            + 'updateItem(m,{title:title.replace(ret,exp).replace(re,"$1"+sdc+"</small>").replace(/(<\\/small><br>\\<font color=").*?(">)/,"$1"+cs.hide+"$2")});'
            + 'putMyVar(m,"0");'
            + '}else{'
            + 'updateItem(m,{title:title.replace(exp,ret).replace(re,"$1"+dc+"</small>").replace(/(<\\/small><br>\\<font color=").*?(">)/,"$1"+cs.show+"$2")});'
            + 'putMyVar(m,"1");'
            + '}'
            + 'return "hiker://empty";})';
        var args = '(' + JSON.stringify(full) + ',' + JSON.stringify(sdc)
            + ',"' + m + '",{"show":"black","hide":"grey"})';
        var lazy = '#noLoading#@lazyRule=.js:' + fn + args;
        title += "<small><a style='text-decoration:none;' href='" + lazy + "'><font color=\"#00B8D9\">展开:</font></a></small>";
    }
    title += '<br><font color="grey">' + sdc + '</small>';
    d.push({
        title: title,
        col_type: 'rich_text',
        url: 'javascript:;',
        extra: { id: m, lineSpacing: 6, textSize: 15, lineVisible: false }
    });
}
function kChannel(ch,page,size,useTime){
  var url=HOST+'/api/channel/'+ch+'?page='+page+'&size='+size;
  if(useTime){var th=''; try{th=getMyVar('ngua_time','')||'';}catch(e){} if(th){url+='&h='+th;}}
  var data=kGet(url);
  return data||{list:[],total:0};
}
function kSlides(rows,hero){
  var wallCh=['movie','drama','variety','anime','short'];
  var out=[];
  for(var r=0;r<3&&out.length<8;r++){
    for(var s=0;s<wallCh.length&&out.length<8;s++){
      var row=kRow(rows,wallCh[s]);
      if(row&&row.videos&&row.videos[r]){var v=row.videos[r]; if(v.cover){out.push(v);}}
    }
  }
  if(!out.length){
    for(var h2=0;h2<hero.length&&out.length<8;h2++){var hv=hero[h2]; if(hv.cover){out.push(hv);}}
  }
  return out;
}
function kBanner(d,slides){
  var sl=[];
  for(var i=0;i<slides.length&&sl.length<8;i++){
    var v=slides[i];
    var tag='';
    if(v.category){tag+=v.category;}
    if(v.latest){tag+=(tag?' · ':'')+v.latest;}
    sl.push({t:v.title||'',s:tag,p:v.cover||'',r:'影视聚合',u:kDetailUrl(v.id)});
  }
  if(sl.length<2){return;}
  var acc=ACC;
  var css='*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.stage{position:relative;height:100%;overflow:hidden;perspective:900px}'
  +'.card{position:absolute;left:50%;top:6px;width:42%;height:212px;margin-left:-21%;border-radius:12px;overflow:hidden;background:#ECE9FF;box-shadow:0 10px 24px rgba(0,0,0,.4);transition:transform .45s cubic-bezier(.22,.61,.36,1),opacity .45s;opacity:0;backface-visibility:hidden}'
  +'.card img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.card:after{content:"";position:absolute;left:0;right:0;bottom:0;height:80px;background:linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,0))}'
  +'.cap{position:absolute;left:8px;right:8px;bottom:8px;z-index:2}'
  +'.cap b{display:block;color:#fff;font-size:16px;font-weight:800;text-shadow:0 1px 4px rgba(0,0,0,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'.cap i{display:inline-block;max-width:100%;margin-top:4px;padding:0 6px;border-radius:8px;background:'+acc+';color:#fff;font-style:normal;font-size:11px;line-height:1.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'.dots{position:absolute;left:0;right:0;bottom:0;text-align:center;height:8px;line-height:8px}'
  +'.dots span{display:inline-block;width:5px;height:5px;margin:0 3px;border-radius:3px;background:rgba(150,150,150,.45);transition:all .3s}'
  +'.dots span.on{width:14px;background:'+acc+'}'
  +'.so{position:absolute;right:12px;top:10px;z-index:60;width:34px;height:34px;border-radius:17px;background:rgba(20,20,28,.45);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center}';
  var soSvg='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="stage" id="stage"></div><div class="dots" id="dots"></div>'
    +'<div class="so" id="so">'+soSvg+'</div>';
  var soUrl='hiker://page/so?rule=影视聚合';
  d.push({title:'',url:'about:blank#autoCache#',desc:'236&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kBannerJsNgua,html,JSON.stringify(sl),soUrl)}});
}
function kHeadCard(d,info){
  var acc=ACC,acc2=ACC2;
  var css='*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:-apple-system,"PingFang SC",sans-serif}'
  +'.wrap{position:relative;height:100%;margin:0 10px;border-radius:16px;overflow:hidden;background:#141318;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'.bg{position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.4);-webkit-filter:blur(22px) saturate(1.4);opacity:.85}'
  +'.mask{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(110deg,rgba(10,10,16,.92) 0%,rgba(10,10,16,.72) 45%,rgba(108,92,231,.5) 100%)}'
  +'.glow{position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,184,217,.45),rgba(0,184,217,0) 70%)}'
  +'.row{position:relative;display:flex;height:100%;padding:12px}'
  +'.pic{flex:0 0 102px;height:144px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(108,92,231,.8),0 0 18px rgba(108,92,231,.55);background:#222}'
  +'.pic img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.info{flex:1;min-width:0;padding-left:12px;display:flex;flex-direction:column;justify-content:center}'
  +'h1{color:#fff;font-size:20px;font-weight:800;line-height:1.25;letter-spacing:.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.6)}'
  +'.tags{margin-top:7px;white-space:nowrap;overflow:hidden}'
  +'.tags span{display:inline-block;margin:0 4px 4px 0;padding:1px 7px;border-radius:9px;font-size:12px;line-height:16px;color:#fff;background:linear-gradient(90deg,'+acc+',#A29BFE)}'
  +'.tags span.o{background:linear-gradient(90deg,#FF5D50,'+acc2+')}'
  +'p{margin-top:3px;color:rgba(255,255,255,.72);font-size:13px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'p b{color:rgba(255,255,255,.45);font-weight:400;margin-right:4px}';
  var badges='',infos='';
  for(var i=0;i<info.b.length;i++){badges+='<span'+(i===0?' class="o"':'')+'>'+kEsc(info.b[i])+'</span>';}
  for(var j=0;j<info.l.length;j++){infos+='<p><b>'+kEsc(info.l[j][0])+'</b>'+kEsc(info.l[j][1])+'</p>';}
  var html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>'+css+'</style>'
    +'<div class="wrap"><div class="bg" style="background-image:url(\''+kEsc(info.p)+'\')"></div><div class="mask"></div><div class="glow"></div>'
    +'<div class="row"><div class="pic"><img src="'+kEsc(info.p)+'" referrerpolicy="no-referrer" onerror="this.style.opacity=0"></div>'
    +'<div class="info"><h1>'+kEsc(info.t)+'</h1><div class="tags">'+badges+'</div>'+infos+'</div></div></div>';
  d.push({url:'about:blank#autoCache#',desc:'168&&list',col_type:'x5_webview_single',extra:{jsLoadingInject:true,js:$.toString(kHeadJsNgua,html)}});
}
var __Ngua={
home:function(){
  var d=[];
  try{
    var cat='all'; try{cat=getMyVar('ngua_cat','all')||'all';}catch(e){}
    var page=1; try{page=parseInt(MY_PAGE,10)||1;}catch(e){}
    if(page>1){
      if(cat==='fav'||cat==='hist'){
        d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});
        try{setResult(d);}catch(e){}
        return d;
      }
      if(cat==='all'){
        var ci=(page-2)%ROT.length;
        var cp=Math.floor((page-2)/ROT.length)+2;
        var rdata=kChannel(ROT[ci],cp,20,true);
        var items=(rdata&&rdata.list)||[];
        for(var i=0;i<items.length;i++){d.push(kMovie3(items[i]));}
      }else{
        var cdata=kChannel(cat,page,20,true);
        var citems=kApplyFilters((cdata&&cdata.list)||[],cat);
        for(var j=0;j<citems.length;j++){d.push(kMovie3(citems[j]));}
      }
      if(!d.length){d.push({title:'没有更多了',col_type:'text_center_1',url:'javascript:;'});}
      try{setResult(d);}catch(e){}
      return d;
    }
    if(cat==='fav'){
      kPills(d,cat);
      var fav=kJArr('ngua_fav');
      if(!fav.length){d.push({title:'还没有追剧，去详情页点 ♡ 追剧',col_type:'text_center_1',url:'javascript:;'});}
      else{
        d.push({title:'共 '+fav.length+' 部',col_type:'text_1',url:'javascript:;'});
        for(var f=0;f<fav.length;f++){d.push(kMovie3({id:fav[f].id,title:fav[f].title,latest:fav[f].latest||'',cover:fav[f].pic||''}));}
        d.push({title:'清空追剧',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){try{putMyVar('ngua_fav','[]');}catch(e){}refreshPage(false);return 'hiker://empty';})});
      }
      try{setResult(d);}catch(e){}
      return d;
    }
    if(cat==='hist'){
      kPills(d,cat);
      var hist=kJArr('ngua_hist');
      if(!hist.length){d.push({title:'还没有看过',col_type:'text_center_1',url:'javascript:;'});}
      else{
        d.push({title:'共 '+hist.length+' 部',col_type:'text_1',url:'javascript:;'});
        for(var h=0;h<hist.length;h++){
          var hv={id:hist[h].id,title:hist[h].title,latest:'看到'+(hist[h].ep||''),cover:hist[h].pic||''};
          d.push(kMovie3(hv));
        }
        d.push({title:'清空看过',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){try{putMyVar('ngua_hist','[]');}catch(e){}refreshPage(false);return 'hiker://empty';})});
      }
      try{setResult(d);}catch(e){}
      return d;
    }
    if(cat!=='all'){
      kPills(d,cat);
      var data=kChannel(cat,1,20,true);
      var total=(data&&data.total)||0;
      var first=(data&&data.list)||[];
      kSubRow(d,cat,first);
      kTimeRow(d);
      kYearRow(d,first);
      var shown=kApplyFilters(first,cat);
      if(kHasFilter(cat,first)){
        d.push({title:'已筛出 '+shown.length+' 部（本页）',col_type:'text_1',url:'javascript:;'});
      }else if(total){
        d.push({title:'共 '+total+' 部 · 按更新时间',col_type:'text_1',url:'javascript:;'});
      }
      for(var f2=0;f2<shown.length;f2++){d.push(kMovie3(shown[f2]));}
      if(!shown.length){d.push({title:kHasFilter(cat,first)?'本页没有符合的，换个筛选或翻页':'没解析到内容，请稍后重试',col_type:'text_center_1',url:'javascript:;'});}
      try{setResult(d);}catch(e){}
      return d;
    }
    var home=kGet(HOST+'/api/home');
    if(!home){d.push({title:'没解析到内容，请稍后重试',col_type:'text_center_1',url:'javascript:;'}); try{setResult(d);}catch(e){} return d;}
    var rows=home.rows||[];
    var hero=home.hero||[];
    var slides=kSlides(rows,hero);
    if(slides.length>=2){kBanner(d,slides);}
    kPills(d,cat);
    var wallCh=['movie','drama','variety','anime','short'];
    var wall=[];
    for(var w=0;w<wallCh.length;w++){
      var wr=kRow(rows,wallCh[w]);
      if(wr&&wr.videos){for(var k=0;k<wr.videos.length;k++){wall.push(wr.videos[k]);}}
    }
    var seen={};
    for(var wi=0;wi<wall.length;wi++){
      var wv=wall[wi];
      if(!wv.id||seen[wv.id]){continue;}
      seen[wv.id]=1;
      d.push(kMovie3(wv));
    }
    if(!wall.length){d.push({title:'没解析到内容，请稍后重试',col_type:'text_center_1',url:'javascript:;'});}
  }catch(e){try{setError('南瓜影视首页解析失败：'+e.message);}catch(e2){} d.push({title:'解析失败：'+e.message,col_type:'text_1',url:'javascript:;'});}
  try{setResult(d);}catch(e){}
  return d;
},
searchFor:function(kw,page){
  kw=String(kw||'').trim();
  if(!kw){return {items:[],total:0,pages:1,hasNext:false};}
  page=parseInt(page,10)||1;
  var data=kGet(HOST+'/api/search?q='+kEnc(kw)+'&page='+page+'&size=20');
  if(!data){return {items:[],total:0,pages:1,hasNext:false,blocked:'empty'};}
  var list=(data&&data.list)||[];
  var total=(data&&data.total)||list.length;
  var items=[],seen={};
  for(var i2=0;i2<list.length;i2++){
    var it=list[i2];
    if(!it.id||seen[it.id]){continue;}
    seen[it.id]=1;
    items.push(it);
  }
  var pages=Math.max(1,Math.ceil(total/20));
  return {items:items,total:total,pages:pages,hasNext:page<pages};
},
wall:function(d,rows){
  for(var i=0;i<(rows||[]).length;i++){d.push(kMovie3(rows[i]));}
},
store:function(k){var s='';try{s=getItem(k,'');}catch(e){}if(!s){return [];}
  try{var a=JSON.parse(s);return (a&&a.length!==undefined)?a:[];}catch(e){return []; }},
saveStore:function(k,a){try{setItem(k,JSON.stringify(a));}catch(e){}},
footer:function(){return {title:'— 到底啦 —',col_type:'text_center_1',url:'hiker://empty'};},

detail:function(){
  var d=[];
  try{
    var apiUrl=HOST+'/api/video/'+kQs('id');
    var v=kGet(apiUrl);
    if(!v){d.push({title:'没找到该影片',col_type:'text_center_1',url:'javascript:;'}); try{setResult(d);}catch(e){} return d;}
    var vid=String(v.id);
    var badges=[];
    if(v.year){badges.push(String(v.year));}
    if(v.region){badges.push(v.region);}
    if(v.genres&&v.genres.length){for(var gi=0;gi<v.genres.length;gi++){if(badges.indexOf(v.genres[gi])<0){badges.push(v.genres[gi]);}}}
    if(v.category){badges.push(v.category);}
    badges=badges.slice(0,6);
    var infos=[];
    var st=v.latest||'';
    if(v.rating){st+=(st?'   评分 ':'评分 ')+v.rating;}
    infos.push(['状态',st]);
    if(v.director){infos.push(['导演',v.director]);}
    if(v.actors&&v.actors.length){infos.push(['主演',v.actors.slice(0,5).join(' / ')]);}
    kHeadCard(d,{t:v.title||'南瓜影视',p:v.cover||'',b:badges,l:infos.slice(0,3)});
    var sources=v.sources||[];
    var lines=[];
    for(var s=0;s<sources.length;s++){
      var eps=sources[s].episodes||[];
      var clean=[];
      for(var e=0;e<eps.length;e++){if(eps[e].url){clean.push({name:eps[e].name||('第'+(e+1)+'集'),url:eps[e].url});}}
      if(clean.length){lines.push({name:sources[s].name||('线路'+(s+1)),eps:clean});}
    }
    var cur=0; try{cur=parseInt(getMyVar('ngua_line','0'),10)||0;}catch(e){}
    if(cur<0||cur>=lines.length){cur=0;}
    var eps=lines.length?lines[cur].eps:[];
    var fav=kFavHas(vid);
    d.push({title:fav?'‘‘’’<small><font color="'+ACC+'">❤ 已追剧</font></small>':'‘‘’’<small>♡ 追剧</small>',col_type:'text_2',url:$('#noLoading#').lazyRule(function(packed){var p=String(packed).split('|||');var id=p[0],t=p[1]||'',pic=p[2]||'',l=p[3]||'';var arr=[];try{arr=JSON.parse(getMyVar('ngua_fav','[]'))||[];}catch(e){}var i=-1;for(var k=0;k<arr.length;k++){if(String(arr[k].id)===String(id)){i=k;break;}}if(i>=0){arr.splice(i,1);}else{arr.unshift({id:id,title:t,pic:pic,latest:l});if(arr.length>30){arr.length=30;}}try{putMyVar('ngua_fav',JSON.stringify(arr));}catch(e){}refreshPage(false);return 'hiker://empty';},vid+'|||'+(v.title||'')+'|||'+(v.cover||'')+'|||'+(v.latest||''))});
    if(eps.length){
      d.push({title:'▶ 立即播放',col_type:'text_2',url:$('#noLoading#').lazyRule(function(packed){return $.require('csdown').Ngua.play(packed);},kPack(eps[0],vid,v.title,v.cover))});
    }
    var hist=kHistGet(vid);
    if(hist&&hist.url){
      d.push({title:'▶ 继续观看 '+hist.ep,col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(packed){return $.require('csdown').Ngua.play(packed);},kPack({name:hist.ep,url:hist.url},vid,v.title,v.cover))});
    }
    setDesc(d,kStrip(v.description||''),100,vid);
    if(lines.length>1){
      d.push({title:'线路',col_type:'text_1',url:'javascript:;'});
      for(var j=0;j<lines.length;j++){
        var active=(j===cur);
        var label=lines[j].name+' ('+lines[j].eps.length+')';
        d.push(kPillSm(label,active,active?'hiker://empty':$('#noLoading#').lazyRule(function(idx){putMyVar('ngua_line',String(idx));refreshPage(false);return 'hiker://empty';},j)));
      }
      d.push(kMoreBtn());
      d.push({col_type:'blank_block'});
    }
    var rev=false; try{rev=getMyVar('ngua_rev_'+vid,'0')==='1';}catch(e){}
    var showIdx=[]; for(var ii=0;ii<eps.length;ii++){showIdx.push(ii);}
    if(rev){showIdx.reverse();}
    var segCount=Math.ceil(eps.length/SEG);
    var seg=0; try{var sv=parseInt(getMyVar('ngua_seg_'+vid,'0'),10); if(!isNaN(sv)&&sv>=0&&sv<segCount){seg=sv;}}catch(e){}
    d.push({title:'选集 · '+eps.length+' 集',col_type:'text_1',url:'javascript:;'});
    d.push({title:rev?'↕ 倒序':'↕ 正序',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(vid2){var k='ngua_rev_'+vid2;try{putMyVar(k,getMyVar(k,'0')==='1'?'0':'1');}catch(e){}refreshPage(false);return 'hiker://empty';},vid),extra:{backgroundColor:SOFT}});
    d.push(kMoreBtn());
    d.push({col_type:'blank_block'});
    if(segCount>1){
      for(var s2=0;s2<segCount;s2++){
        var a=s2*SEG+1,b=Math.min((s2+1)*SEG,eps.length);
        d.push(kPillSm(a+'-'+b+'集',s2===seg,s2===seg?'hiker://empty':$('#noLoading#').lazyRule(function(packed){var p=String(packed).split('|');try{putMyVar('ngua_seg_'+p[0],p[1]);}catch(e){}refreshPage(false);return 'hiker://empty';},vid+'|'+s2)));
      }
      d.push({col_type:'blank_block'});
    }
    var shown=showIdx.slice(seg*SEG,seg*SEG+SEG);
    var ct='text_2'; if(eps.length>30){ct='text_5';}else if(eps.length>20){ct='text_4';}else if(eps.length>10){ct='text_3';}
    for(var k=0;k<shown.length;k++){
      var ep=eps[shown[k]];
      var epTitle=ep.name;
      if(hist&&hist.ep===ep.name){epTitle='<font color="#00C853">'+ep.name+'</font>';}
      d.push({title:epTitle,url:$('#noLoading#').lazyRule(function(packed){return $.require('csdown').Ngua.play(packed);},kPack(ep,vid,v.title,v.cover)),col_type:ct,extra:{id:'ngua_'+cur+'_'+shown[k],cls:'playlist'}});
    }
    if(!eps.length){d.push({title:'没解析到选集，请稍后重试',col_type:'text_center_1',url:'javascript:;'});}
    try{
      var ch=v.channel||'movie';
      var rel=kChannel(ch,1,20,false);
      var relList=(rel&&rel.list)||[];
      var relItems=[];
      for(var r=0;r<relList.length&&relItems.length<12;r++){
        if(relList[r].id===v.id){continue;}
        relItems.push(kMovie3(relList[r]));
      }
      if(relItems.length){
        d.push({title:'相关推荐',col_type:'text_1',url:'javascript:;'});
        for(var q=0;q<relItems.length;q++){d.push(relItems[q]);}
      }
    }catch(e){}
  }catch(e){try{setError('南瓜影视详情解析失败：'+e.message);}catch(e2){} d.push({title:'解析失败：'+e.message,col_type:'text_1',url:'javascript:;'});}
  try{setResult(d);}catch(e){}
  return d;
},
play:function(u){
  var s=String(u||MY_URL||'').split('#')[0];
  var parts=s.split('|||');
  var url=parts[0];
  if(parts.length>=5){
    var vid=parts[1],ep=parts[2],title=parts[3],pic=parts[4];
    try{
      var h=kJArr('ngua_hist');
      h=h.filter(function(x){return String(x.id)!==String(vid);});
      h.unshift({id:vid,title:title,pic:pic,ep:ep,url:url});
      if(h.length>20){h.length=20;}
      kJSet('ngua_hist',h);
    }catch(e){}
  }
  return url+'#isVideo=true#';
},
addFav:function(it){
  try{
    var arr=kJArr('ngua_fav');
    var id=String(it.id);
    var exists=false;
    for(var i=0;i<arr.length;i++){if(String(arr[i].id)===id){exists=true;break;}}
    if(!exists){
      arr.unshift({id:id,title:it.title||'',pic:it.pic||'',latest:it.latest||''});
      if(arr.length>30){arr.length=30;}
      kJSet('ngua_fav',arr);
    }
  }catch(e){}
  return 'hiker://empty';
}
};
function kHeadJsNgua(html){
  if(window.__nguaHead){return;}
  window.__nguaHead=1;
  document.documentElement.innerHTML=html;
}
function kBannerJsNgua(html,slidesJson,soUrl){
  if(window.__nguaBan){return;}
  window.__nguaBan=1;
  document.documentElement.innerHTML=html;
  var slides=[];
  try{slides=JSON.parse(slidesJson||'[]');}catch(e){}
  if(!slides||!slides.length){return;}
  var stage=document.getElementById('stage');
  var dots=document.getElementById('dots');
  if(!stage){return;}
  var n=slides.length,cur=0,cards=[],dotEls=[],i,timer=null;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function openSlide(sl){
    var u=String(sl['u']||''),t=String(sl['t']||'详情');
    if(!u){return;}
    var bu=u.indexOf("hiker://")===0?u.replace("?page=","?rule="+encodeURIComponent("影视聚合")+"&page="):u;
    var fr="";var ri=u.indexOf("@rule=");if(ri>=0){fr=u.substring(ri+6);}
    var b=(typeof fy_bridge_app!=='undefined'&&fy_bridge_app)?fy_bridge_app:(typeof fba!=='undefined'&&fba)?fba:null;
    if(b&&b['open']){try{b['open'](JSON.stringify({rule:'影视聚合',title:t,url:bu,findRule:fr,group:"",col_type:"movie_3",extra:{}}));return;}catch(e){}}
    location.href=u;
  }
  var soEl=document.getElementById('so');
  if(soEl){soEl.onclick=function(e){if(e&&e.stopPropagation){e.stopPropagation();}openSlide({t:'搜索',u:soUrl,r:(slides[0]||{})['r']});};}
  for(i=0;i<n;i++){
    (function(sl,idx){
      var card=document.createElement('div');
      card.className='card';
      card.innerHTML='<img src="'+esc(sl.p)+'" alt="" referrerpolicy="no-referrer" onerror="this.style.opacity=0"><div class="cap"><b>'+esc(sl.t)+'</b>'+(sl.s?'<i>'+esc(sl.s)+'</i>':'')+'</div>';
      card.onclick=function(){if(idx!==cur){go(idx);}else{openSlide(sl);}};
      stage.appendChild(card);
      cards.push(card);
      if(dots){var sp=document.createElement('span');dots.appendChild(sp);dotEls.push(sp);}
    })(slides[i],i);
  }
  function layout(){
    for(var j=0;j<n;j++){
      var d=j-cur,ad=Math.abs(d);
      var z,r,s,o,b;
      if(ad===0){z=60;r=0;s=1.07;o=1;b=1;}
      else if(ad===1){z=-50;r=d>0?-45:45;s=0.9;o=0.85;b=0.6;}
      else{z=-160;r=d>0?-60:60;s=0.73;o=0.45;b=0.45;}
      cards[j].style.transform='translateX('+(d*72)+'px) translateZ('+z+'px) rotateY('+r+'deg) scale('+s+')';
      cards[j].style.opacity=o;
      cards[j].style.filter='brightness('+b+')';
      cards[j].style.zIndex=String(100-ad*10);
    }
    for(var k=0;k<dotEls.length;k++){dotEls[k].className=(k===cur)?'on':'';}
  }
  function go(i){cur=((i%n)+n)%n;layout();}
  function auto(){timer=setInterval(function(){go(cur+1);},3500);}
  var sx=0;
  stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;clearInterval(timer);},{passive:true});
  stage.addEventListener('touchend',function(e){
    var dx=e.changedTouches[0].clientX-sx;
    if(dx<-30){go(cur+1);}else if(dx>30){go(cur-1);}
    clearInterval(timer);auto();
  },{passive:true});
  auto();layout();
}


return __Ngua;
})()
};
function kHeadJsSd(html){
  if(window.__sdHead){return;}
  window.__sdHead=1;
  document.documentElement.innerHTML=html;
}

function kHeadJsHj(html){
  if(window.__hjHead){return;}
  window.__hjHead=1;
  document.documentElement.innerHTML=html;
}

function kHeadJsKz(html){
  if(window.__kzHead){return;}
  window.__kzHead=1;
  document.documentElement.innerHTML=html;
}
function kHeadJsQw(html){
  if(window.__qwHead){return;}
  window.__qwHead=1;
  document.documentElement.innerHTML=html;
}
$.exports = csdown;
