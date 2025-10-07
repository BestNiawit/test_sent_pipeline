pipeline {
  agent any

  options {
    timestamps()
  }

  stages {
    stage('Install deps (optional)') {
      steps {
        // If your environment already has Node, you can remove this
        sh 'node -v || echo "Node must be available on the agent"'
      }
    }

    stage('Generate JSON to OneDrive') {
      steps {
        echo "🏃 Running Node script to write JSON into OneDrive-synced folder"
        // On Windows agents, use 'bat "node run-tests.js"'
        script {
          def isWindows = isUnix() ? false : true
          if (isWindows) {
            bat 'node run-tests.js'
          } else {
            sh 'node run-tests.js'
          }
        }
      }
    }
  }

  post {
    always {
      echo "✅ Pipeline finished."
    }
  }
}
