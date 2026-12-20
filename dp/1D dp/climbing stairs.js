//climbing stairs using recursion
function Climbbstair(n){
    if(n===0 || n===1){
        return 1;
    }
    return Climbbstair(n-1)+Climbbstair(n-2);   
}


//using memoization

function Climbbstairdp(n){
    let dp =new array(n+1).fill(0);
    //we are basically calculating dp[i] and we have filled the table -1 as initial valueand if its not -1 that means we have a value for that 
    if(dp[i]!==-1){
        return dp[i];
    }
    dp[i]=solve(i-1)+solve(i-2);
    return dp[i];
    return solve(n);
}

//using tabulation
function Climbbstairdp(n){
    let dp =new array(n+1).fill(0);
    //so basically here we know the value of 0 and 1 , so we would directly start from two
    dp[0]=1;
    dp[1]=1;
    for(let i=2;i<=n;i++){
        dp[i]=dp[i-1]+dp[i-2];
    }
    return dp[n];
}
//space optimization approach (most important)
//here the approach is that we dont need to store all the elements , and only storing the prev element could give us and answer
function Climbbstairdp(n){
    let prev1=1;
    let prev2=1;
    for(let i=2;i<n;i++){
        let curr=prev1+prev2;
        prev2=prev1;
        prev1=curr;
    }
    return prev1;
}
