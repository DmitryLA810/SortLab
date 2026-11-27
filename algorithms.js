// Each generator yields a snapshot after an elementary operation.
function* bubble(a){for(let i=a.length-1;i>0;i--){let changed=false;for(let j=0;j<i;j++){yield ['compare',j,j+1];if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];changed=true;yield ['swap',j,j+1];}}if(!changed)break;}}
function* merge(a,l=0,r=a.length){if(r-l<2)return;let m=(l+r)>>1;yield* merge(a,l,m);yield* merge(a,m,r);let b=a.slice(l,m),c=a.slice(m,r),i=0,j=0,k=l;while(i<b.length||j<c.length){if(i<b.length&&j<c.length)yield ['compare',l+i,m+j];a[k]=(j===c.length||(i<b.length&&b[i]<=c[j]))?b[i++]:c[j++];yield ['write',k++];}}
function* quick(a,l=0,r=a.length-1){if(l>=r)return;let p=a[r],i=l;for(let j=l;j<r;j++){yield ['compare',j,r];if(a[j]<=p){if(i!==j){[a[i],a[j]]=[a[j],a[i]];yield ['swap',i,j];}i++;}}if(i!==r){[a[i],a[r]]=[a[r],a[i]];yield ['swap',i,r];}yield* quick(a,l,i-1);yield* quick(a,i+1,r);}
if(typeof module!=='undefined')module.exports={bubble,merge,quick};
function* insertion(a){for(let i=1;i<a.length;i++){let j=i;while(j>0){yield ['compare',j-1,j];if(a[j-1]<=a[j])break;[a[j-1],a[j]]=[a[j],a[j-1]];yield ['swap',j-1,j];j--}}}
function* selection(a){for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){yield ['compare',m,j];if(a[j]<a[m])m=j}if(m!==i){[a[i],a[m]]=[a[m],a[i]];yield ['swap',i,m]}}}
function* heap(a){function* down(i,n){while(2*i+1<n){let j=2*i+1;if(j+1<n){yield ['compare',j,j+1];if(a[j+1]>a[j])j++}yield ['compare',i,j];if(a[i]>=a[j])break;[a[i],a[j]]=[a[j],a[i]];yield ['swap',i,j];i=j}}for(let i=Math.floor(a.length/2)-1;i>=0;i--)yield* down(i,a.length);for(let n=a.length-1;n>0;n--){[a[0],a[n]]=[a[n],a[0]];yield ['swap',0,n];yield* down(0,n)}}
if(typeof module!=='undefined')Object.assign(module.exports,{insertion,selection,heap});
