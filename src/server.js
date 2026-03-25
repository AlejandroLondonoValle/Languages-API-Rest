import app from './app.js';

const main = ()=>{
    app.listen(app.get('port'));
    console.log(`Servidor en puerto http://localhost:${app.get('port')}/api/languages`);
}

main();
