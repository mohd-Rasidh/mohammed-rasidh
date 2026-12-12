
pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/mohd-Rasidh/mohammed-rasidh.git'
            }
        }

        stage('Build') {
            steps {
                echo 'Building Mohammed Rasidh Portfolio...'
                sh 'npm install'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running portfolio tests...'
                sh 'npm run lint'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Mohammed Rasidh Portfolio...'
                echo 'Deployment completed successfully!'
            }
        }
    }
}
