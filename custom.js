const ctx = document.getElementById('chart').getContext('2d');

const gradient = ctx.createLinearGradient(0, 0, 0, 400);

gradient.addColorStop(0, 'rgba(255,122,69,0.60)');
gradient.addColorStop(1, 'rgba(255,122,69,0)');

new Chart(ctx, {

  type: 'line',

  data: {

    labels: [
      'Jan','Feb','Mar','Apr','May','Jun',
      'Jul','Aug','Sep','Oct','Nov','Dec'
    ],

    datasets: [{

      label:'Deals',

      data: [
        120, 250, 580, 430, 510, 390,
        560, 300, 360, 480, 420, 590
      ],

      borderColor:'#ff7a45',

      backgroundColor:gradient,

      fill:true,

      borderWidth:5,

      tension:0.3,

      pointRadius:0
    }]
  },

  options: {

    responsive:true,

    maintainAspectRatio:false,

    plugins:{
      legend:{
        display:false
      }
    },

    scales:{

      x:{

        ticks:{
          color:'rgba(255,255,255,0.3)',
          font:{
            size:15
          }
        },

        grid:{
          display:false
        },

        border:{
          display:false
        }
      },

      y:{

        min:0,
        max:600,

        ticks:{

          stepSize:100,

          color:'rgba(255,255,255,0.35)',

          callback:(value)=>{
            if(value === 0) return '';
            return '$' + value;
          }
        },

        grid:{
          display:false
        },

        border:{
          display:false
        }
      }
    }
  }
});