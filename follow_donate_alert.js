const { Job, Queue, Worker } = require("bullmq");
const redisConnection = require("../config/redisConnection");
const models = require("../models");
const ItemVariant = models.ItemVariant;
const { QueryTypes } = require("sequelize");


const sendAlertInfoQueue = new Queue(
  "sendAlertInfo",
  redisConnection
);

exports.sendAlertInfo = async function(streamKey, socket, io) {

	try{

	  sendAlertInfoQueue.add(
	    "alertSend",
	    {
	      streamKey,
	      socket,
	      io
	    },
	    {
	      removeOnComplete: true,
	      removeOnFail: true,
	    }
	  );
	}
	catch(error){

	}

}

new Worker(
  "sendAlertInfo",
  async (job) => {
  	let items;
    if (job.name === "alertSend") {
      //console.log(job);
	    const q = `select * from item_variant iv
				inner join variant v on v.ID = iv.variantID
			  inner join user u on u.ID = iv.userID
			  inner join alert_condition ac on ac.ID = iv.alert_conditionID
			  inner join animation ani on ani.ID = iv.animationInID
			  inner join animation ano on ano.ID = iv.animationOutID
			  inner join layout l on l.ID = iv.layoutID
			  inner join font_size fs on fs.ID = iv.font_sizeID
			  inner join font f on f.ID = iv.fontID
			  inner join voice_alert va on va.ID = iv.voice_alertID
			  where iv.streamKey = ?`;
        //console.log('items');
        items = await ItemVariant.sequelize.query(q, {
        	replacements: [job.data.streamKey],
          type: QueryTypes.SELECT,
        });

    }        
    //console.log(items);
    //job.data.socket.emit('follow2', 'Adam STTN');
    //job.data.io.emit('follow2', 'Adam STTN');
    return items;
  },
  redisConnection
);

async function donate(streamKey, bits, result, result2, type){

		if(bits){
      let items;
      if(type === 1){
				const q = `select iv.ID as item_variantID,iv.streamKey, iv.*, v.*, u.*,ac.*,l.*,fs.*,f.*,va.*  from item_variant iv
					left join variant v on v.ID = iv.variantID
					left join user u on u.ID = iv.userID
					left join alert_condition ac on ac.ID = iv.alert_conditionID
					left join layout l on l.ID = iv.layoutID
					left join font_size fs on fs.ID = iv.font_sizeID
					left join font f on f.ID = iv.fontID
					left join voice_alert va on va.ID = iv.voice_alertID
					where iv.streamKey = ? and iv.bits between ? and ? order by iv.bits limit 1`;

			    items = await ItemVariant.sequelize.query(q, {
			      replacements: [streamKey, result, result2],
			      type: QueryTypes.SELECT,
			    });

			    await Promise.all(
		        items.map(async (iv) => {
		        	iv['s3alertImage'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/' + iv.alertImageName;

		        	iv['s3alertSound'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/'  + iv.alertSoundName;
		        })
		      );

			    return items;
      }
      else{
        const q = `select iv.ID as item_variantID,iv.streamKey, iv.*, v.*, u.*,ac.*,l.*,fs.*,f.*,va.*  from item_variant iv
					left join variant v on v.ID = iv.variantID
					left join user u on u.ID = iv.userID
					left join alert_condition ac on ac.ID = iv.alert_conditionID
					left join layout l on l.ID = iv.layoutID
					left join font_size fs on fs.ID = iv.font_sizeID
					left join font f on f.ID = iv.fontID
					left join voice_alert va on va.ID = iv.voice_alertID
					where iv.streamKey = ? and iv.bits >= ? order by iv.bits limit 1`;

			    items = await ItemVariant.sequelize.query(q, {
			      replacements: [streamKey, result],
			      type: QueryTypes.SELECT,
			    });

			    await Promise.all(
		        items.map(async (iv) => {
		        	iv['s3alertImage'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/' + iv.alertImageName;

		        	iv['s3alertSound'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/'  + iv.alertSoundName;
		        })
		      );

		      return items;
      }

		}

}

exports.sendSocketAlertInfo = async function(streamKey, item_variantID, bits, variantID, socket, io) {

	try{
      let result, result2, donate_result;
      if(variantID === 1 && item_variantID)
      {
      	//inner join animation ani on ani.ID = iv.animationInID
				//inner join animation ano on ano.ID = iv.animationOutID
		    const q = `select iv.ID as item_variantID,iv.streamKey, iv.*, v.*, u.*,ac.*,l.*,fs.*,f.*,va.*  from item_variant iv
					left join variant v on v.ID = iv.variantID
				  left join user u on u.ID = iv.userID
				  left join alert_condition ac on ac.ID = iv.alert_conditionID
				  left join layout l on l.ID = iv.layoutID
				  left join font_size fs on fs.ID = iv.font_sizeID
				  left join font f on f.ID = iv.fontID
				  left join voice_alert va on va.ID = iv.voice_alertID
				  where iv.streamKey = ? and iv.ID = ?`;

	      let items = await ItemVariant.sequelize.query(q, {
	        	replacements: [streamKey, item_variantID],
	          type: QueryTypes.SELECT,
	        });

	      await Promise.all(
	        items.map(async (iv) => {
	        	iv['s3alertImage'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/' + iv.alertImageName;

	        	iv['s3alertSound'] = process.env.AWS_URL + 'Live_Streaming/Storage/' + iv.streamKey + '/'  + iv.alertSoundName;
	        })
	      );

	        socket.emit('send_test_alert', items);
	        io.emit('send_test_alert', items);

	        socket.emit('follow', items);
	        io.emit('follow', items);
      }
      else if(variantID === 2 && !item_variantID){

		    let bit_already = await ItemVariant.findAll({
			      where: { variantID, streamKey,  },
			      order: [
	            ['bits', 'DESC'],
	          ],
	          attributes: ['bits'],
			      raw: true,
		    });

        for(let i=0; i< bit_already.length; i++)
        {
          console.log(bit_already[i].bits);console.log('donate');
          if(bit_already[i+1]){

		      	switch (true){

		      	  case (bits >= bit_already[i].bits && bits < bit_already[i+1].bits):
		              donate_result = await donate(streamKey, bits, bit_already[i].bits, bit_already[i+1].bits, 1); // show 100 bits alert
		              console.log(donate_result);console.log('efefef');
		              break;
		      	}
          }
          else{
          	donate_result = await donate(streamKey, bits, bit_already[i].bits, 0, 2); // show 100 bits alert
          	console.log(donate_result);console.log('ehghghgh');
          }

        }

	      socket.emit('send_test_alert', donate_result);
	      io.emit('send_test_alert', donate_result);

	      socket.emit('follow', donate_result);
	      io.emit('follow', donate_result);
      }
	}
	catch(error){
    console.log(error);
	}
};

