const nodemailer=require('nodemailer')

const SendEmail=async (to,subject,text)=>{
	const transporter = nodemailer.createTransport({
		service: 'Gmail',
		auth:{
			user:'rajpootdisha42@gmail.com',
		    pass:'hdpf qmea qmyj trab',

		},
	});
    const mailOptions={
     from:'rajpootdisha42@gmail.com',
	 to ,
	 subject,
	 text,
	};

await transporter.sendMail(mailOptions);

};
 module.exports = {SendEmail};