const { exec } = require('child_process');

function killPort(port) {
  return new Promise((resolve, reject) => {
    // 使用lsof查找端口占用进程
    exec(`lsof -ti :${port}`, (err, stdout) => {
      if (err) {
        // 如果没有进程占用端口，直接返回
        if (err.code === 1) {
          resolve(false);
        } else {
          reject(err);
        }
        return;
      }

      // 杀死进程
      const pids = stdout.trim().split('\n').filter(pid => pid);
      if (pids.length > 0) {
        exec(`kill -9 ${pids.join(' ')}`, (killErr) => {
          if (killErr) {
            reject(killErr);
          } else {
            console.log(`成功杀死 ${pids.length} 个占用 ${port} 端口的进程`);
            resolve(true);
          }
        });
      } else {
        resolve(false);
      }
    });
  });
}

// 使用示例
killPort(3000).then(killed => {
  if (killed) {
    console.log('进程已杀死，现在可以启动服务器');
  } else {
    console.log('端口未被占用');
  }
}).catch(err => {
  console.error('杀死进程时出错:', err);
  // 如果lsof命令不可用，尝试使用netstat
  exec(`netstat -tuln | grep ${port}`, (netErr, stdout) => {
    if (netErr) {
      console.error('无法找到占用端口的进程:', netErr);
    } else {
      console.log('端口占用信息:', stdout);
    }
  });
});