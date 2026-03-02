let i = 54;
while(i <= 85){
    // console.log(i);

    i++;
    /**
     * i++ --> agay howr karona [i] loop a dokar satay satay e 54 nh hoiya 55 hoya nicha kaj korva
    */
    if(i % 5 == 0){
        console.log("Hi I am before continue");
        continue;
        // console.log("Hi I am after continue");

        /**
         * aita pawar satay satay sob skip mmh
         * ar nicha jaibo nh
        */
    }

    /**
     * oy jochon skip [Continue] takay pabay then oy nicha asar sojog e paita ca nh 
     * jar karona Increment oo hoita ca nh loop or modda e gorta ca
    */
    console.log(i);
    i++;
}