pipeline {
  agent { label 'jenkins-slave' }

  stages {
    stage('Build and Up') {
      steps {
        sh 'docker compose up --build -d' 
      }
    }
  }
}
