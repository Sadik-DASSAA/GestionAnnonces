# annonces_project/annonces_project/__init__.py

# Ce fichier est nécessaire pour que Django utilise PyMySQL comme pilote MySQL.
# Il doit être présent et contenir ces lignes.
import pymysql
pymysql.install_as_MySQLdb()
