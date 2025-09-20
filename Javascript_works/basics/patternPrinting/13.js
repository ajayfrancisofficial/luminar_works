        //      *       //6 spaces before
        //    * *       //4 spaces before  
        //  * * *       //2 spaces before 
        //* * * *       //0 spaces before 



        count=6
        for(r=1;r<=4;r++){
            s=''
            
            for(sp=1;sp<=count;sp++){
                s+=' '                                    //mistake
                
            }
            for(st=1;st<=r;st++){
                s+='* '
            }
            console.log(s);
            count=count-2
        }