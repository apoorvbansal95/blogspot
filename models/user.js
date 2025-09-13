const {Schema, model }= require('mongoose')
const {createHmac}= require('crypto')
const secret= 'abcde'


const userSchema= new Schema({
    fullName:{
        type:String, 
        required:true

    },
    email:{
        type:String, 
        required:true, 
        unique:true
    }, 
    salt:{
        type:String,
    },

    password:{
        type:String,
        required:true
    }, 
    profileImage:{
        type:String, 
        default:'./public/images/default.png'
    }, 
    role:{
        type:String, 
        enum:["USER", "ADMIN"], 
        default:"USER"
    }

}, {timestamps:true})  


//
userSchema.static('matchPassword',async function(email, password){
    const user=await this.findOne({email})
    if(!user){
        throw new Error("User not found");
    }
    const salt= user.salt
    console.log("salt is", salt)
    const hashPassword= user.password
    const newHash= createHmac('sha256', salt)
                    .update(password).digest('hex')
    if(hashPassword!==newHash) throw new Error("incorrect password")
return {...user, password:undefined, salt:undefined}
} )



// middleware for hashing the password
userSchema.pre('save', function(next){
    const user= this
    if(!user.isModified('password')) return ;

    const hashPassword=createHmac('sha256', secret)
               .update(this.password)
               .digest('hex');

    this.salt=secret
    this.password=hashPassword
    next()
})

const User= model('user', userSchema) 
module.exports= User