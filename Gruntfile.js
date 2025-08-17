module.exports = function(grunt) {

  
  grunt.initConfig({

    
    less: {
      desenvolvimento: {
        files: {
          'css/style.css': 'less/style.less'
        }
      }
    },   

   
    uglify: {
      meu_js: {
        files: {
          'js/script.min.js': ['js/script.js'] 
        }
      }  
    }

  });

  
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');


  grunt.registerTask('default', ['less', 'uglify']);

};
