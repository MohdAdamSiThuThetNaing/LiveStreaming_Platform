require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const rateLimit = require("express-rate-limit");
const useragent = require("express-useragent");
const session = require("express-session");
const cron = require('node-cron');
const mysqldump = require('mysqldump');
const moment = require('moment');
const node_media_server = require('./livestream/media_server');
const streamsRouter = require("./routes/streams");
const authRouter = require("./routes/auth");
const homeRouter = require("./routes/home");
const chatRouter = require("./routes/chat");
const alertRouter = require("./routes/alert");
const shopRouter = require("./routes/shop");
const earnRouter = require('./routes/earn');
const recommandationRouter = require("./routes/recommandation");
const analyticsRouter =require("./routes/analytics");
const browseRouter = require("./routes/browse");
const followRouter = require("./routes/follow");
const profileRouter = require("./routes/profile");
const banRouter = require("./routes/ban");
const subBenefitRoutes = require('./routes/subBenefit');
const config = require("./config/default");
const socketFunctions = require("./sockets/web_socket");
const LiveSocketFunctions = require("./sockets/live_socket");
const StreamController = require("./controllers/StreamController");
const OnlineUserController = require("./controllers/OnlineUserController");
const ChatController = require("./controllers/ChatController");
const SubscribeController = require("./controllers/SubscribeController");
const RecommandationController = require("./controllers/RecommandationController");
const FollowController = require("./controllers/FollowController");
const BanController = require("./controllers/BanController");
const successResponse = require("./utils/successResponse");
const errorResponse = require("./utils/errorResponse");
const axios = require('axios');
const bodyParser = require("body-parser");
const fs = require('fs');
const initializeSocket = require('./sockets/initialize_socket');
const saveThumbnail = require('./livestream/save-thumbnail');
const { sendAlertInfo, sendSocketAlertInfo } = require("./queue/sendalertinfo.queue");

const cors = require("cors");

const app = express(); 
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({ resave: true, secret: "123456", saveUninitialized: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const whitelist = [process.env.WLIST];
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true);
      //callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

const whitelist_live = [process.env.WLIST_TEST];
const corsOptions_live = {
  origin: function (origin, callback) {
    if (!origin || whitelist_live.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true);
      //callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

const whitelist_nzl = [process.env.WLIST_NZL];
const corsOptions_nzl = {
  origin: function (origin, callback) {
    if (!origin || whitelist_nzl.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true);
      //callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use(cors(corsOptions_live));
app.use(cors(corsOptions_nzl));
app.set("trust proxy", 1); 
require('events').EventEmitter.defaultMaxListeners = 100;
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 15 minutes
  max: 5000, // limit each IP to 100 requests per windowMs
});
app.use(limiter);
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(useragent.express());
app.use("/streams", streamsRouter);
app.use("/auth", authRouter);
app.use("/home", homeRouter);
app.use("/chat", chatRouter);
app.use("/follow", followRouter);
app.use("/browse", browseRouter);
app.use("/profile", profileRouter);
app.use("/alert", alertRouter);
app.use("/shop", shopRouter);
app.use("/overview",analyticsRouter);
app.use("/overview",earnRouter);
app.use("/home", subBenefitRoutes);

app.use("/ban",banRouter);
app.use("/recommandation",recommandationRouter);

// app.use(errorHandler);
app.use(logger("dev"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/views/indexnew.html"));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/donation-screen/:id', function(req, res){
    //res.sendFile(__dirname + '/views/donation-screen.html');
});

app.get('/myapp', function(req, res){
    res.send("Hello from the root application URL");
});

 const port = 4008;
 const socketIo = require("socket.io");
 let io;
 const http = require("http");
 const server = http.createServer(app);

  if(process.env.APP_ENV_ST === 'server'){

    const http = require("https");

    const key  = fs.readFileSync('/etc/letsencrypt/live/http.axletechmm.com/privkey.pem');
    const cert = fs.readFileSync('/etc/letsencrypt/live/http.axletechmm.com/fullchain.pem');

    const server = http.createServer({key, cert}, app);
    const io = socketIo(server);

    io.attach(server, {
      cors: {
        origin: ['*', 'https://dt6hzbll9jvda.cloudfront.net'],
      },
    });

     io.on("connection", async (socket) => {
      console.log('Socket connected');
      let key, url;
      cron.schedule("*/10 * * * * * ", async () => { ////59 * * * * *
         //console.log("running a task every 30 second");

         url = [process.env.PROTOCOL] + "://" + [process.env.HOST] + "/api/streams";
         await StreamController.deleteLive(url, socket, io);
         await StreamController.getStreamsData(url, socket, io);
         await emitLive(url, socket, io);

      });

      cron.schedule("*/2 * * * * *", async () => { // every 2 second
        await emitLive(url, socket, io);
      });

      await socketFunctions(socket, io);

      socket.on('disconnect', () => {
        console.log('user disconnected');
      });

    });
    //initializeSocket(app);
  }
  else{

     io = socketIo(server);
     cron.schedule("*/1 * * * * *", async () => {

        await FollowController.setCronRenew();
     });

     cron.schedule("*/1 * * * * *", async () => {

        await FollowController.deleteOver7daysstorage();
        await FollowController.deleteOver30daysstoragePremium();
     });

     io.on("connection", async (socket) => {
      console.log('Socket connected');
      let key, url;
      cron.schedule("*/10 * * * * * ", async () => {
         //console.log("running a task every 30 second");

         url = [process.env.PROTOCOL] + "://" + [process.env.HOST] + "/api/streams";
         await StreamController.deleteLive(url, socket, io);
         await StreamController.getStreamsData(url, socket, io);
         await emitLive(url, socket, io);

      });

      cron.schedule("*/2 * * * * *", async () => { // every 2 second
        await emitLive(url, socket, io);
      });

      await socketFunctions(socket, io);

      await LiveSocketFunctions(socket, io);


      socket.on('send_message_whisper', async ( Obej )=> {
        console.log(Obej);
        let subscribe = await ChatController.addConversation(Obej.sender_userID, Obej.receiver_userID, Obej.status, Obej.message, Obej.sender, Obej.receiver, Obej.send_time, Obej.roomNo, socket, io);
      });
      
      //------------- start testing socket ------------

      socket.on('donate',(msg)=> {
        socket.broadcast.emit('donate','Receive donate');
      });

      //------------- end testing socket ------------


      socket.on('disconnect', () => {
        console.log('user disconnected');
      });

    });

  }



server.listen(port, async () => {
  console.log(`Listening on ports ${port}`);
});
//test_server.run();
node_media_server.run();

module.exports = app;
