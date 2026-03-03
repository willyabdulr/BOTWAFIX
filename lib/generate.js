const kombo = (target) => {
    const link2 = target
  
    let kodeId, kodeId2;
  
    if (
      link2 === '344'
    ) {
      kodeId = ['ML172','ML172'];
    } else if (
      link2 === '429'
    ) {
      kodeId = ['ML257','172'];
    } else if (
      link2 === '10'
    ) {
      kodeId = ['ML5','ML5'];
    } else {
      kodeId = null;
    }
  
    return kodeId;
  }
  
  module.exports = {
    kombo,
  };