window.showOfficers=function(changes){
var box=document.getElementById('offlist');if(!box)return;
var all={};(SITE.officers||[]).concat(changes||[]).forEach(function(o){var m=all[o.role]||(all[o.role]={});Object.keys(o).forEach(function(k){if(o[k])m[k]=o[k]})});
box.textContent='';
Object.keys(all).forEach(function(k){var o=all[k];if(o.removed)return;
 var card=document.createElement('div');card.className='officer';
 function add(tag,text){var el=document.createElement(tag);el.textContent=text;card.append(el);return el}
 add('h3',o.role);if(o.name)add('p',o.name);
 if(o.about)add('p',o.about);
 var mail=o.email||SITE.alumniEmail;add('a',mail).href='mailto:'+mail;
 box.append(card)});
};
showOfficers();
