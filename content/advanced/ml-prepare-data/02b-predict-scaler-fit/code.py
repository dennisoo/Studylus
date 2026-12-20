from sklearn.preprocessing import StandardScaler

scaler = StandardScaler().fit([[2], [4]])
print(scaler.mean_[0], scaler.scale_[0])
print(scaler.transform([[7], [3], [1]]).ravel().tolist())
print(StandardScaler().fit_transform([[7]]).ravel().tolist())
